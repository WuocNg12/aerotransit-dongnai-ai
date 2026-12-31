# -*- coding: utf-8 -*-
"""
Dịch vụ kết nối Gemini API phục vụ phân tích ảnh món ăn/thực đơn/di sản và trợ lý hỏi đáp lịch trình.
Có cơ chế trả lời dự phòng khi chưa cấu hình khóa API hoặc gián đoạn mạng.
"""

from __future__ import annotations

import asyncio
import hashlib
import json
import os
import re
import sys
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import httpx

from backend.engine import _localize, load_catalog

BASE_DIR = Path(__file__).resolve().parent.parent
PRIMARY_MODEL = "gemini-4-neon"
MODEL_CASCADE = [
    "gemini-4-neon",
    "gemini-3.1-flash-lite",
    "gemini-4-helium",
]
GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models"
CACHE_TTL_SEC = 300.0
CACHE_MAX_SIZE = 128
_TEXT_CACHE: Dict[str, Tuple[float, str, str]] = {}


def _clean_text(text: str) -> str:
    cleaned = text.replace("\u2014", ", ").replace(" -- ", ", ")
    cleaned = re.sub(r"\*\*([^*]+)\*\*", r"\1", cleaned)
    cleaned = re.sub(r"^\s*#+\s*", "", cleaned, flags=re.MULTILINE)
    cleaned = re.sub(r"\s+,", ",", cleaned)
    cleaned = re.sub(r",\s*,+", ", ", cleaned)
    return cleaned.strip()


def _load_dotenv_once() -> None:
    env_file = BASE_DIR / ".env"
    if not env_file.exists():
        return
    try:
        for raw_line in env_file.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k and k not in os.environ and v and v != "paste_your_key_here":
                os.environ[k] = v
    except OSError:
        pass


_load_dotenv_once()


def _get_api_key() -> Optional[str]:
    _load_dotenv_once()
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if len(key) >= 15 and key != "paste_your_key_here":
        return key
    return None


def _extract_final_text(data: Dict[str, Any]) -> str:
    candidates = data.get("candidates") or []
    if not candidates:
        return ""
    parts = (candidates[0].get("content") or {}).get("parts") or []
    texts = [p.get("text", "") for p in parts if isinstance(p, dict) and p.get("text") and not p.get("thought")]
    return "\n".join(texts).strip()


def _build_catalog_digest(language: str = "vi") -> str:
    cat = load_catalog()
    lines = ["VERIFIED DONG NAI & LONG THANH VENUES (distance from LTIA, hours, price, address, phone):"]
    for s in cat["destinations"]:
        hrs = "24/24" if s.get("is_24h") else f"{s['open_time']}-{s['close_time']}"
        ph = f" | Tel: {s['phone']}" if s.get("phone") else ""
        lines.append(
            f"- {_localize(s['name'], language)} ({s['distance_km']}km, {hrs}, ~{s['estimated_cost_vnd']:,} VND): "
            f"{_localize(s['ticket_note'], language)} | {_localize(s['address'], language)}{ph}"
        )
    lines.append("OCOP CLICK & COLLECT AT TERMINAL 1 (in-terminal stock, STEBs sealed in 5-8 min, locks <45 min before departure):")
    for p in cat["ocop_products"]:
        lines.append(f"- {_localize(p['name'], language)}: {p['price_vnd']:,} VND (~${p['price_usd']:.1f})")
    lines.append(
        "AIRPORT TIPS: Left-luggage counters operate at International Arrival Hall Level 1. "
        "Ride-hailing/electric taxis run along Highway 51 (QL51). "
        "Boarding cut-off guard stops OCOP pre-orders within 45 min of takeoff; free cancellation/auto-refund if gate changes."
    )
    return "\n".join(lines)


async def _call_gemini(
    parts: List[Dict[str, Any]], max_tokens: int = 850
) -> Tuple[Optional[str], Optional[str]]:
    key = _get_api_key()
    if not key:
        return None, None

    is_text_only = all("inline_data" not in p for p in parts)
    cache_key = ""
    if is_text_only:
        raw_key = json.dumps(parts, sort_keys=True, ensure_ascii=False)
        cache_key = hashlib.sha256(raw_key.encode("utf-8")).hexdigest()
        hit = _TEXT_CACHE.get(cache_key)
        if hit and (time.monotonic() - hit[0]) < CACHE_TTL_SEC:
            return hit[1], hit[2]

    headers = {"x-goog-api-key": key, "Content-Type": "application/json"}
    timeout = httpx.Timeout(10.5, connect=3.0)
    client_kwargs: Dict[str, Any] = {"timeout": timeout}
    if sys.platform == "win32":
        client_kwargs["transport"] = httpx.AsyncHTTPTransport(local_address="0.0.0.0")

    async with httpx.AsyncClient(**client_kwargs) as client:
        for model_name in MODEL_CASCADE:
            payload = {
                "contents": [{"parts": parts}],
                "generationConfig": {
                    "thinkingConfig": {"thinkingLevel": "low"},
                    "temperature": 0.35,
                    "maxOutputTokens": max_tokens,
                },
            }
            max_attempts = 3 if model_name == "gemini-3.1-flash-lite" else 1
            for attempt in range(max_attempts):
                try:
                    resp = await client.post(
                        f"{GEMINI_BASE}/{model_name}:generateContent",
                        headers=headers,
                        json=payload,
                    )
                    if resp.status_code == 200:
                        text = _extract_final_text(resp.json())
                        if text:
                            cleaned = _clean_text(text)
                            if is_text_only and cache_key:
                                if len(_TEXT_CACHE) >= CACHE_MAX_SIZE:
                                    oldest_key = min(_TEXT_CACHE, key=lambda k: _TEXT_CACHE[k][0])
                                    _TEXT_CACHE.pop(oldest_key, None)
                                _TEXT_CACHE[cache_key] = (time.monotonic(), cleaned, model_name)
                            return cleaned, model_name
                    if resp.status_code in (429, 503) and attempt < max_attempts - 1:
                        await asyncio.sleep(1.0 + attempt * 0.6)
                        continue
                    break
                except Exception:
                    if attempt < max_attempts - 1:
                        await asyncio.sleep(0.8 + attempt * 0.5)
                        continue
                    break
    return None, None


def _offline_story(plan: Dict[str, Any], language: str) -> str:
    b = plan["budget"]
    spots = plan.get("selected_destinations", [])
    names = ", ".join(_localize(s["name"], language) for s in spots)
    total_str = f"{b.get('estimated_total_vnd', 0):,}".replace(",", ".")
    venues_str = f"{b.get('estimated_venues_vnd', 0):,}".replace(",", ".")
    taxi_str = f"{b.get('estimated_transport_vnd', 0):,}".replace(",", ".")
    back_t = b.get("arrive_airport_time") or b.get("must_return_depart_time")

    if plan["mode"] == "IN_TERMINAL_SAFE":
        if plan.get("safe_reason_code") == "CLOSED_AT_HOUR" and plan.get("closed_safe_subtext"):
            return plan["closed_safe_subtext"]
        copy = {
            "vi": f"Tính từ {b['arrival_time']} đến chuyến bay lúc {b['next_flight_time']}, nghỉ ngơi tại Nhà ga T1 là phương án an toàn nhất. Bạn có thể đặt giữ trước quà đặc sản tại Ki-ốt OCOP T1 và bật nhắc giờ ra cửa khởi hành ngay trên web.",
            "en": f"From {b['arrival_time']} to your {b['next_flight_time']} flight, relaxing in Terminal 1 is safest. Pre-reserve gifts at T1 OCOP kiosks and set a boarding gate reminder.",
            "ko": f"{b['arrival_time']}부터 {b['next_flight_time']}까지는 T1 터미널 내 휴식이 가장 안전합니다. OCOP 픽업과 탑승 알림을 활용해 보세요.",
            "ja": f"{b['arrival_time']}から{b['next_flight_time']}まではT1ターミナル内での休憩が最も安心です。OCOP取り置きや搭乗リマインダーをご利用ください。",
        }
        return copy.get(language, copy["vi"])

    copy = {
        "vi": f"Theo mốc giờ {b['arrival_time']}, các điểm phù hợp gồm {names} (vé & ăn khoảng {venues_str}đ, ước tính xe khứ hồi ~{taxi_str}đ). Rời điểm cuối lúc {b.get('leave_last_spot_time', b['must_return_depart_time'])} để có mặt lại Nhà ga T1 lúc {back_t}, kịp chuyến {b['next_flight_time']}.",
        "en": f"Starting at {b['arrival_time']}, suggested stops are {names} (venues ~{b.get('estimated_venues_vnd', 0):,} VND, round-trip taxi ~{b.get('estimated_transport_vnd', 0):,} VND). Arrive back at Terminal 1 by {back_t} for your {b['next_flight_time']} flight.",
        "ko": f"{b['arrival_time']} 기준 추천 코스는 {names}입니다 (입장·식사 약 {b.get('estimated_venues_vnd', 0):,} VND, 왕복 택시 약 {b.get('estimated_transport_vnd', 0):,} VND). {back_t}까지 T1 터미널에 도착하세요.",
        "ja": f"{b['arrival_time']}時点のおすすめは{names}です（入場・食事約{b.get('estimated_venues_vnd', 0):,} VND、往復タクシー約{b.get('estimated_transport_vnd', 0):,} VND）。{back_t}までにT1ターミナルへ戻る安心行程です。",
    }
    return copy.get(language, copy["vi"])


async def generate_ai_storytelling(
    plan: Dict[str, Any],
    language: str = "vi",
    pace: str = "balanced",
    interests: Optional[List[str]] = None,
) -> Tuple[str, Optional[str]]:
    lang_names = {"vi": "Vietnamese", "en": "English", "ko": "Korean", "ja": "Japanese"}
    b = plan["budget"]
    spots_info = [
        {
            "name": _localize(s["name"], language),
            "distance_km": s["distance_km"],
            "visit_window": s.get("visit_window", ""),
            "hours": s.get("hours_label", ""),
            "cost_vnd": s.get("estimated_cost_vnd", 0),
            "summary": _localize(s.get("highlights", ""), language),
        }
        for s in plan.get("selected_destinations", [])
    ]
    extra_note = ""
    if plan.get("safe_reason_code") == "CLOSED_AT_HOUR":
        extra_note = (
            f"IMPORTANT: Venues matching the user's selected theme are closed between {b['arrival_time']} and {b['next_flight_time']}. "
            f"Do NOT say the layover is too short. Clearly explain they are closed during this window and suggest resting in Terminal 1, "
            f"picking 12h-18h+ overnight, or previewing {plan.get('preview_clock', '08:00')}.\n"
        )
    prompt = (
        f"You are AeroTransit DongNai AI at Long Thanh International Airport (LTIA). "
        f"Write 2 concise, warm, clear sentences in {lang_names.get(language, 'Vietnamese')}. "
        f"Never use em-dash or markdown '**'. Explain why these open stops fit the clock time, pace, and budget.\n"
        f"{extra_note}"
        f"Clock: {b['arrival_time']} | Next flight: {b['next_flight_time']} | Leave last stop: {b.get('leave_last_spot_time', b['must_return_depart_time'])} | Arrive back T1: {b.get('arrive_airport_time', b['must_return_depart_time'])}\n"
        f"Pace: {pace} | Venues/Food cost: {b.get('estimated_venues_vnd', 0):,} VND | Est. taxi round-trip: {b.get('estimated_transport_vnd', 0):,} VND | Total: {b.get('estimated_total_vnd', 0):,} VND\n"
        f"Always keep venue cost and taxi cost consistent and transparent (do not confuse them). Never mention skipped closed venues if overnight_shifted is true ({plan.get('overnight_shifted', False)}).\n"
        f"Stops: {json.dumps(spots_info, ensure_ascii=False)}"
    )
    ai_text, model_used = await _call_gemini([{"text": prompt}], max_tokens=600)
    if ai_text:
        return ai_text, model_used
    return _offline_story(plan, language), None


async def analyze_culture_image(
    sample_id: Optional[str] = None,
    image_base64: Optional[str] = None,
    mime_type: str = "image/jpeg",
    language: str = "vi",
    mode: str = "dish",
) -> Dict[str, Any]:
    lang = language if language in ("vi", "en", "ko", "ja") else "vi"
    catalog = load_catalog()
    samples = catalog["culture_lens_samples"]

    # Các mẫu thực đơn song ngữ có sẵn
    sample_menus = catalog.get("sample_menus", [])
    if not image_base64 and sample_id and (sample_id == "sample-menu" or sample_id.startswith("menu-")):
        m = next((x for x in sample_menus if x["id"] == sample_id), sample_menus[0] if sample_menus else None)
        if m:
            return {
                "id": m["id"],
                "image": m["image"],
                "title": _localize(m["title"], lang),
                "price_badge": _localize(m["price_badge"], lang),
                "dining_note": _localize(m["dining_note"], lang),
                "menu_items": m["items"],
                "near_spot_id": m.get("near_spot_id", ""),
                "mode": "menu",
                "is_relevant": True,
                "ai_live": False,
            }

    if sample_id and not image_base64:
        sample = next((s for s in samples if s["id"] == sample_id), samples[0])
        tr = sample["translations"].get(lang, sample["translations"]["vi"])
        return {
            "image": sample.get("image", ""),
            "title": tr["title"],
            "category_label": _localize(sample["category_label"], lang),
            "story": tr["story"],
            "eating_tip": tr["eating_tip"],
            "allergens": sample["allergens"].get(lang, sample["allergens"]["vi"]),
            "suitability": sample.get("suitability", {}).get(lang, sample.get("suitability", {}).get("vi", [])),
            "staff_card_vi": sample.get("staff_card_vi", ""),
            "pronounce_text": sample.get("pronounce_text", tr["title"]),
            "near_spot_id": sample.get("near_spot_id", ""),
            "search_area": sample.get("search_area"),
            "mode": mode,
            "is_relevant": True,
        }

    if image_base64:
        lang_names = {"vi": "Vietnamese", "en": "English", "ko": "Korean", "ja": "Japanese"}
        clean_b64 = image_base64.split(",", 1)[1] if "," in image_base64 else image_base64
        if mode == "menu":
            prompt = (
                f"STEP 1: Check whether this image actually shows a restaurant/cafe menu, price list, food signboard, or dishes with text. "
                f"If NOT (for example: video games, memes, code/app screens, selfies, or unrelated objects), respond strictly as raw JSON: "
                f'{{"is_relevant": false, "notice": "<1 short polite sentence in {lang_names.get(lang, "Vietnamese")} saying this photo is not a menu or price board and inviting them to pick another photo>"}}.\n'
                f"STEP 2: Extract up to 8 visible menu items and translate each item into English, Korean, and Japanese. "
                f"Never use em-dash characters or markdown. Respond strictly as raw JSON with keys:\n"
                f'"is_relevant": true,\n'
                f'"title": "<Restaurant/menu title in {lang_names.get(lang, "Vietnamese")}>",\n'
                f'"price_badge": "<1 short price fairness note in {lang_names.get(lang, "Vietnamese")}>",\n'
                f'"dining_note": "<1 concise ordering/dietary tip in {lang_names.get(lang, "Vietnamese")}>",\n'
                f'"menu_items": [{{"vi_name": "<exact Vietnamese name>", "price_vnd": <integer VND or 0>, "en_name": "<English>", "ko_name": "<Korean>", "ja_name": "<Japanese>", "tag": "<short spice/allergen/style note in English>", "recommended": <true/false>}}]'
            )
            raw, model_used = await _call_gemini(
                [{"text": prompt}, {"inline_data": {"mime_type": mime_type, "data": clean_b64}}],
                max_tokens=1400,
            )
            if raw:
                try:
                    parsed = json.loads(raw.removeprefix("```json").removeprefix("```").removesuffix("```").strip())
                    if parsed.get("is_relevant") is False:
                        fallback_notice = {
                            "vi": "Ảnh này không phải thực đơn hay biển giá quán ăn. Bạn hãy chọn ảnh rõ chữ hơn nhé!",
                            "en": "This photo does not appear to be a menu or price board. Please try another photo.",
                            "ko": "이 사진은 메뉴판이나 가격표가 아닙니다. 다른 사진을 선택해 주세요.",
                            "ja": "この写真はメニューや価格表ではないようです。別の写真をお選びください。",
                        }.get(lang, "Ảnh này không phải thực đơn hay biển giá quán ăn.")
                        return {
                            "is_relevant": False,
                            "notice": _clean_text(str(parsed.get("notice") or fallback_notice)),
                            "mode": "menu",
                            "ai_live": bool(model_used),
                            "ai_model": model_used,
                        }
                    cleaned_items = []
                    for idx, it in enumerate(parsed.get("menu_items") or []):
                        if not isinstance(it, dict):
                            continue
                        vi_n = _clean_text(str(it.get("vi_name", "")))
                        if not vi_n:
                            continue
                        raw_price = it.get("price_vnd", 0)
                        try:
                            price_int = max(0, int(raw_price))
                        except Exception:
                            price_int = 0
                        tag_str = _clean_text(str(it.get("tag", "")))
                        cleaned_items.append({
                            "id": f"ai-item-{idx}",
                            "vi_name": vi_n,
                            "price_vnd": price_int,
                            "en_name": _clean_text(str(it.get("en_name") or vi_n)),
                            "ko_name": _clean_text(str(it.get("ko_name") or vi_n)),
                            "ja_name": _clean_text(str(it.get("ja_name") or vi_n)),
                            "tag": {"vi": tag_str, "en": tag_str, "ko": tag_str, "ja": tag_str},
                            "recommended": bool(it.get("recommended", idx == 0)),
                        })
                    if cleaned_items:
                        return {
                            "is_relevant": True,
                            "title": _clean_text(str(parsed.get("title") or "Thực đơn vừa quét")),
                            "price_badge": _clean_text(str(parsed.get("price_badge") or "Đã trích xuất giá niêm yết từ ảnh thực đơn")),
                            "dining_note": _clean_text(str(parsed.get("dining_note") or "Chạm chọn món để tạo câu gọi món tiếng Việt.")),
                            "menu_items": cleaned_items,
                            "mode": "menu",
                            "ai_live": bool(model_used),
                            "ai_model": model_used,
                        }
                except Exception:
                    pass

        if mode == "heritage":
            role_inst = (
                "Decode this Vietnamese temple, ceramic craft, souvenir, or historic landmark. "
                "Explain its origin/cultural significance, etiquette/photography tip, and one polite Vietnamese phrase in staff_card_vi."
            )
        else:
            role_inst = (
                "Identify this dish, ingredient, or specialty drink for a traveler at Long Thanh Airport, Dong Nai. "
                "Describe flavor/origin, give a practical eating tip, list allergens, note suitability (e.g. mild/senior-friendly), "
                "and provide one polite Vietnamese ordering phrase in staff_card_vi."
            )

        prompt = (
            f"STEP 1: Check whether this image actually shows food, drink, fruit/produce, a restaurant menu/price board, pottery/handicrafts/souvenirs, or a cultural/tourist landmark/place. "
            f"If NOT (for example: video games, anime/game UI screenshots, memes, code/app screens, selfies, or unrelated objects), respond strictly as raw JSON: "
            f'{{"is_relevant": false, "notice": "<1 short polite sentence in {lang_names.get(lang, "Vietnamese")} saying this image is not food, menu, or travel heritage and inviting them to pick another photo>"}} and omit other fields.\n'
            f"STEP 2: If it IS relevant, follow this role:\n{role_inst}\n"
            f"Never use em-dash characters or markdown. Respond strictly as raw JSON in {lang_names.get(lang, 'Vietnamese')} with keys: "
            f'"is_relevant": true, "title", "category_label", "story" (2 crisp sentences), "eating_tip" (1 concise tip), '
            f'"allergens" (string array), "suitability" (array of 2 short tags).'
        )
        raw, model_used = await _call_gemini(
            [{"text": prompt}, {"inline_data": {"mime_type": mime_type, "data": clean_b64}}],
            max_tokens=950,
        )
        if raw:
            try:
                parsed = json.loads(raw.removeprefix("```json").removeprefix("```").removesuffix("```").strip())
                title_chk = str(parsed.get("title", "")).strip().lower()
                if parsed.get("is_relevant") is False or title_chk in ("không áp dụng", "not applicable", "n/a", ""):
                    fallback_notice = {
                        "vi": "Ảnh này không phải món ăn, thực đơn hay điểm tham quan du lịch. Bạn hãy chọn ảnh khác nhé!",
                        "en": "This photo does not appear to be food, a menu, or a travel landmark. Please try another photo.",
                        "ko": "이 사진은 음식, 메뉴판 또는 관광 명소가 아닙니다. 다른 사진을 선택해 주세요.",
                        "ja": "この写真は料理・メニュー・観光名所ではないようです。別の写真をお選びください。",
                    }.get(lang, "Ảnh này không phải món ăn, thực đơn hay điểm tham quan du lịch.")
                    return {
                        "is_relevant": False,
                        "notice": _clean_text(str(parsed.get("notice") or fallback_notice)),
                        "mode": mode,
                        "ai_live": bool(model_used),
                        "ai_model": model_used,
                    }
                title_cleaned_out = _clean_text(str(parsed.get("title", "")))
                return {
                    "is_relevant": True,
                    "title": title_cleaned_out,
                    "category_label": _clean_text(str(parsed.get("category_label", ""))),
                    "story": _clean_text(str(parsed.get("story", ""))),
                    "eating_tip": _clean_text(str(parsed.get("eating_tip", ""))),
                    "allergens": [_clean_text(str(a)) for a in (parsed.get("allergens") or [])],
                    "suitability": [_clean_text(str(s)) for s in (parsed.get("suitability") or [])],
                    "pronounce_text": title_cleaned_out,
                    "near_spot_id": "",
                    "search_area": {
                        "lat": 10.7756,
                        "lng": 106.9551,
                        "dish_keyword": title_cleaned_out,
                        "area_label": {
                            "vi": "Quanh khu vực Long Thành & TP. Đồng Nai",
                            "en": "Around Long Thanh & Dong Nai City",
                            "ko": "롱탄 및 동나이시 일대",
                            "ja": "ロンタン・ドンナイ市周辺",
                        },
                    } if mode == "dish" else None,
                    "mode": mode,
                    "ai_live": bool(model_used),
                    "ai_model": model_used,
                }
            except Exception:
                pass

    fb = samples[0]
    tr = fb["translations"].get(lang, fb["translations"]["vi"])
    return {
        "image": fb.get("image", ""),
        "title": tr["title"],
        "category_label": _localize(fb["category_label"], lang),
        "story": tr["story"],
        "eating_tip": tr["eating_tip"],
        "allergens": fb["allergens"].get(lang, fb["allergens"]["vi"]),
        "suitability": fb.get("suitability", {}).get(lang, fb.get("suitability", {}).get("vi", [])),
        "staff_card_vi": fb.get("staff_card_vi", ""),
        "pronounce_text": fb.get("pronounce_text", tr["title"]),
        "near_spot_id": fb.get("near_spot_id", ""),
        "mode": mode,
        "is_relevant": True,
    }


def _offline_chat_reply(question: str, language: str) -> str:
    q = (question or "").lower()
    cat = load_catalog()
    rain_spots = [
        _localize(s["name"], language)
        for s in cat.get("destinations", [])
        if s.get("rain_safe")
    ][:3]
    rain_txt = ", ".join(rain_spots) if rain_spots else "Long Thành Quán, Gốm Biên Hòa"

    if any(k in q for k in ("mưa", "rain", "비", "雨")):
        return {
            "vi": f"Nếu trời mưa, bạn nên ưu tiên điểm có mái che như {rain_txt}, hoặc nán lại Nhà ga T1 dùng Ống kính AI và Quầy OCOP.",
            "en": f"In rainy weather, choose covered spots like {rain_txt}, or stay inside Terminal 1 with AI Lens and the OCOP kiosk.",
            "ko": f"비가 올 때는 {rain_txt} 같은 실내·지붕 있는 장소나 T1 터미널 내 OCOP 키오스크를 추천합니다.",
            "ja": f"雨天時は{rain_txt}など屋根のあるスポットやT1内のAIレンズ・OCOPキオスクがおすすめです。",
        }.get(language, f"Nếu trời mưa, hãy chọn {rain_txt}.")

    if any(k in q for k in ("hành lý", "luggage", "valy", "수하물", "荷物")):
        return {
            "vi": "Quầy gửi hành lý lớn hoạt động tại Sảnh đến Quốc tế Tầng 1 (Nhà ga T1 LTIA). Bạn nên gửi gọn vali rồi di chuyển theo trục QL51 để nhẹ nhàng hơn.",
            "en": "Left-luggage counters operate at International Arrival Hall Level 1 (Terminal 1). Storing heavy bags lets you travel smoothly along Highway 51.",
            "ko": "대형 수하물 보관소는 T1 1층 국제선 도착 로비에 있습니다. 짐을 맡기고 가볍게 이동하세요.",
            "ja": "大型手荷物預かり所はT1 1階国際線到着ロビーにあります。荷物を預けると快適に移動できます。",
        }.get(language, "Quầy gửi hành lý nằm ở Sảnh đến Quốc tế Tầng 1 Nhà ga T1.")

    if any(k in q for k in ("taxi", "xe", "grab", "택시", "タクシー")):
        return {
            "vi": "Bạn có thể đón taxi điện hoặc xe công nghệ ngay sảnh T1 chạy dọc QL51. Chi phí khứ hồi tham khảo từ 300.000đ cho Vành đai 1 quanh Long Thành.",
            "en": "Electric taxis and ride-hailing cars wait outside Terminal 1 along Highway 51. Round-trip fares to Ring 1 around Long Thanh start around 300,000 VND.",
            "ko": "T1 출구에서 전기 택시 및 호출 차량을 바로 이용할 수 있습니다. 롱탄 인근 왕복은 약 300,000 VND 수준입니다.",
            "ja": "T1出口から電気タクシーや配車アプリを利用できます。ロンタン近郊の往復目安は約300,000 VNDです。",
        }.get(language, "Taxi điện và xe công nghệ hoạt động ngay sảnh T1 theo trục QL51.")

    if any(k in q for k in ("lớn tuổi", "gia đình", "trẻ", "senior", "family", "가족", "家族")):
        return {
            "vi": "Đi cùng người lớn tuổi hoặc trẻ nhỏ, hãy chọn nhịp độ Thong thả (+15 phút dự phòng) trong mục Tùy chỉnh chi tiết, ưu tiên quán ăn có mái che gần sân bay và đặt trước gà hấp bưởi hoặc món ít cay.",
            "en": "For seniors or children, pick Relaxed pace (+15m buffer) in Customize details, prioritize nearby covered eateries, and choose mild dishes such as pomelo-steamed chicken.",
            "ko": "어르신이나 아이와 동행 시 상세 설정에서 여유로운 일정(+15분)을 선택하고 가까운 실내 식당과 순한 메뉴를 추천합니다.",
            "ja": "ご年配の方やお子様連れは詳細設定でゆったりペース(+15分)を選び、空港近くの屋根付き食堂や辛さのない料理がおすすめです。",
        }.get(language, "Nên chọn nhịp độ Thong thả (+15 phút dự phòng) và điểm có mái che gần sân bay.")

    if any(k in q for k in ("giá", "mở cửa", "price", "hours", "요금", "料金")):
        sample_lines = "; ".join(
            f"{_localize(s['name'], language)} ({s['open_time']}-{s['close_time']}, ~{s['estimated_cost_vnd']:,}đ)"
            for s in cat.get("destinations", [])[:3]
        )
        return {
            "vi": f"Mức giá và giờ mở cửa tham khảo: {sample_lines}. Bạn có thể bấm nút Hỏi AI trên từng thẻ điểm đến để xem thông tin chính xác nhất.",
            "en": f"Reference hours and budgets: {sample_lines}. Tap Ask AI on any stop card for full details.",
            "ko": f"참고 요금 및 운영시간: {sample_lines}. 각 명소의 AI 질문 버튼으로 자세히 확인하세요.",
            "ja": f"目安料金と営業時間: {sample_lines}。各スポットのAI質問ボタンで詳細を確認できます。",
        }.get(language, f"Tham khảo: {sample_lines}.")

    return {
        "vi": "Bạn có thể hỏi chi tiết giá vé, giờ mở cửa, địa chỉ, gửi hành lý tại sảnh T1 hoặc cách gọi món ít cay/không đậu phộng.",
        "en": "Feel free to ask about ticket prices, opening hours, luggage counters at T1, or mild/peanut-free ordering phrases.",
        "ko": "입장료, 영업시간, T1 수하물 보관소, 음식 알레르기 주문 문구 등 무엇이든 물어보세요.",
        "ja": "料金、営業時間、T1荷物預かり所、辛さ控えめやアレルギー注文フレーズなどお気軽にご質問ください。",
    }.get(language, "Bạn có thể hỏi chi tiết giá vé, giờ mở cửa và địa chỉ.")


async def ask_travel_assistant(
    question: str,
    language: str = "vi",
    layover_hours: float = 8.0,
    visa_eligible: bool = True,
    current_time: str = "",
    pace: str = "balanced",
    interests: Optional[List[str]] = None,
    plan_context: Optional[Dict[str, Any]] = None,
    history: Optional[List[Dict[str, str]]] = None,
) -> Tuple[str, Optional[str]]:
    lang_names = {"vi": "Vietnamese", "en": "English", "ko": "Korean", "ja": "Japanese"}
    catalog_digest = _build_catalog_digest(language)
    plan_str = json.dumps(plan_context, ensure_ascii=False) if plan_context else "None"
    hist_lines = [
        f"{'Traveler' if x.get('role') == 'user' else 'Assistant'}: {str(x.get('text', ''))[:240]}"
        for x in (history or [])[-6:]
    ]
    prompt = (
        f"You are AeroTransit DongNai AI Concierge at Long Thanh International Airport (LTIA).\n"
        f"Reply clearly in {lang_names.get(language, 'Vietnamese')} (3 to 4 crisp sentences or short '-' lines).\n"
        f"NEVER use em-dash or markdown '**'. Cite real facts strictly from the catalog below.\n"
        f"Clock: {current_time or 'unknown'} | Layover: {layover_hours}h | Exit: {visa_eligible} | Pace: {pace}\n"
        f"Active plan: {plan_str}\n"
        f"Recent chat: {chr(10).join(hist_lines) if hist_lines else 'None'}\n\n"
        f"{catalog_digest}\n\nQUESTION: {question}"
    )
    ai_text, model_used = await _call_gemini([{"text": prompt}], max_tokens=850)
    if ai_text:
        return ai_text, model_used
    return _offline_chat_reply(question, language), None
