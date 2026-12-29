# -*- coding: utf-8 -*-
"""
Dịch vụ AI trung tâm sử dụng Gemini 4 Neon (mức suy luận thấp: thinkingLevel="low").
Tự động đọc GEMINI_API_KEY từ biến môi trường hoặc file .env nội bộ (không hardcode key lên GitHub).
"""

from __future__ import annotations

import json
import os
import re
import sys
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


def _clean_no_emdash(text: str) -> str:
    """Loại bỏ ký tự em-dash để đảm bảo văn phong nhất quán."""
    cleaned = text.replace("\u2014", ", ").replace(" -- ", ", ")
    cleaned = re.sub(r"\s+,", ",", cleaned)
    cleaned = re.sub(r",\s*,+", ", ", cleaned)
    return cleaned.strip()


def _load_dotenv_once() -> None:
    """Đọc file .env gọn nhẹ mà không cần cài thêm python-dotenv."""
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
    """Bỏ qua các part suy luận nội bộ (thought=True) để lấy đúng câu trả lời cuối."""
    candidates = data.get("candidates") or []
    if not candidates:
        return ""
    parts = (candidates[0].get("content") or {}).get("parts") or []
    texts = [p.get("text", "") for p in parts if isinstance(p, dict) and p.get("text") and not p.get("thought")]
    return "\n".join(texts).strip()


async def _call_gemini(
    parts: List[Dict[str, Any]], max_tokens: int = 700
) -> Tuple[Optional[str], Optional[str]]:
    """Gọi chuỗi mô hình Gemini (thinkingLevel: low): ưu tiên gemini-4-neon, tự chuyển dự phòng khi cần."""
    key = _get_api_key()
    if not key:
        return None, None

    headers = {"x-goog-api-key": key, "Content-Type": "application/json"}
    timeout = httpx.Timeout(6.0, connect=2.5)
    client_kwargs: Dict[str, Any] = {"timeout": timeout}
    if sys.platform == "win32":
        client_kwargs["transport"] = httpx.AsyncHTTPTransport(local_address="0.0.0.0")

    async with httpx.AsyncClient(**client_kwargs) as client:
        for model_name in MODEL_CASCADE:
            payload = {
                "contents": [{"parts": parts}],
                "generationConfig": {
                    "thinkingConfig": {"thinkingLevel": "low"},
                    "temperature": 0.4,
                    "maxOutputTokens": max_tokens,
                },
            }
            try:
                resp = await client.post(
                    f"{GEMINI_BASE}/{model_name}:generateContent",
                    headers=headers,
                    json=payload,
                )
                if resp.status_code == 200:
                    text = _extract_final_text(resp.json())
                    if text:
                        return _clean_no_emdash(text), model_name
            except Exception:
                continue
    return None, None


def _offline_story(plan: Dict[str, Any], language: str) -> str:
    b = plan["budget"]
    spots = plan.get("selected_destinations", [])
    names = ", ".join(_localize(s["name"], language) for s in spots)

    if plan["mode"] == "IN_TERMINAL_SAFE":
        copy = {
            "vi": f"Với chuyến bay lúc {b['next_flight_time']}, nghỉ ngơi ngay trong nhà ga là lựa chọn an toàn nhất. Bạn có thể khám phá ẩm thực Đồng Nai qua ống kính AI hoặc đặt quà đặc sản OCOP giao tận cổng chờ chỉ trong 15 đến 25 phút.",
            "en": f"For your {b['next_flight_time']} flight, unwinding inside the terminal is the smoothest option. Explore Dong Nai cuisine with AI Lens or order cabin-ready OCOP gifts directly to your gate in 15 to 25 minutes.",
            "ko": f"{b['next_flight_time']} 항공편을 위해 터미널 내에서 여유롭게 쉬시는 것을 추천합니다. AI 렌즈로 동나이 문화를 살펴보거나 탑승구에서 OCOP 선물을 바로 받아보세요.",
            "ja": f"{b['next_flight_time']}発のフライトを守るため、ターミナル内でのリラックスが最適です。AIレンズでドンナイ文化を楽しんだり、搭乗ゲートでOCOP名産品をお受け取りいただけます。",
        }
        return copy.get(language, copy["vi"])

    copy = {
        "vi": f"Bạn hoàn toàn đủ thời gian khám phá {names}. Lộ trình đã giữ trọn {b['safety_buffer_minutes']} phút dự phòng an toàn, chỉ cần lên xe quay về sân bay đúng {b['must_return_depart_time']} là kịp chuyến bay lúc {b['next_flight_time']}.",
        "en": f"You have plenty of comfortable time to enjoy {names}. With a {b['safety_buffer_minutes']}-minute safety buffer already built in, simply head back at {b['must_return_depart_time']} for your {b['next_flight_time']} flight.",
        "ko": f"{names} 코스를 여유롭게 즐기실 수 있습니다. {b['safety_buffer_minutes']}분 안전 여유 시간이 확보되어 있으니 {b['must_return_depart_time']}에 공항으로 출발하시면 됩니다.",
        "ja": f"{names}を安心して楽しめるスケジュールです。{b['safety_buffer_minutes']}分の余裕を確保しているため、{b['must_return_depart_time']}に空港へ向かえば間に合います。",
    }
    return copy.get(language, copy["vi"])


async def generate_ai_storytelling(
    plan: Dict[str, Any], language: str = "vi"
) -> Tuple[str, Optional[str]]:
    lang_names = {"vi": "Vietnamese", "en": "English", "ko": "Korean", "ja": "Japanese"}
    spots_info = [
        {"name": _localize(s["name"], language), "distance_km": s["distance_km"]}
        for s in plan.get("selected_destinations", [])
    ]
    prompt = (
        f"You are AeroTransit DongNai AI at Long Thanh International Airport, Vietnam. "
        f"Write exactly 2 warm, concise, natural sentences in {lang_names.get(language, 'Vietnamese')}. "
        f"Never use the em-dash character. Only mention the verified stops provided below.\n"
        f"Mode: {plan['mode']}\n"
        f"Next flight: {plan['budget']['next_flight_time']}\n"
        f"Must depart back to airport: {plan['budget']['must_return_depart_time']}\n"
        f"Verified stops: {json.dumps(spots_info, ensure_ascii=False)}"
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
) -> Dict[str, Any]:
    lang = language if language in ("vi", "en", "ko", "ja") else "vi"
    catalog = load_catalog()
    samples = catalog["culture_lens_samples"]

    if sample_id and not image_base64:
        sample = next((s for s in samples if s["id"] == sample_id), samples[0])
        tr = sample["translations"].get(lang, sample["translations"]["vi"])
        return {
            "icon": sample["icon"],
            "title": tr["title"],
            "category_label": _localize(sample["category_label"], lang),
            "story": tr["story"],
            "eating_tip": tr["eating_tip"],
            "allergens": sample["allergens"].get(lang, sample["allergens"]["vi"]),
        }

    if image_base64:
        lang_names = {"vi": "Vietnamese", "en": "English", "ko": "Korean", "ja": "Japanese"}
        clean_b64 = image_base64.split(",", 1)[1] if "," in image_base64 else image_base64
        prompt = (
            f"Analyze this photo for a traveler at Long Thanh Airport, Dong Nai, Vietnam. "
            f"Identify the dish, ceramic craft, souvenir, or Vietnamese sign. "
            f"Never use the em-dash character. Respond strictly as JSON (no markdown) in "
            f"{lang_names.get(lang, 'Vietnamese')} with keys: "
            f'"title", "category_label", "story" (2 crisp sentences), "eating_tip" (1 short tip), "allergens" (string array).'
        )
        raw, model_used = await _call_gemini(
            [{"text": prompt}, {"inline_data": {"mime_type": mime_type, "data": clean_b64}}],
            max_tokens=1024,
        )
        if raw:
            try:
                parsed = json.loads(raw.removeprefix("```json").removeprefix("```").removesuffix("```").strip())
                return {
                    "icon": "📷",
                    "title": _clean_no_emdash(str(parsed.get("title", ""))),
                    "category_label": _clean_no_emdash(str(parsed.get("category_label", ""))),
                    "story": _clean_no_emdash(str(parsed.get("story", ""))),
                    "eating_tip": _clean_no_emdash(str(parsed.get("eating_tip", ""))),
                    "allergens": [_clean_no_emdash(str(a)) for a in (parsed.get("allergens") or [])],
                    "ai_live": bool(model_used),
                    "ai_model": model_used,
                }
            except Exception:
                pass

    fb = samples[0]
    tr = fb["translations"].get(lang, fb["translations"]["vi"])
    return {
        "icon": fb["icon"],
        "title": tr["title"],
        "category_label": _localize(fb["category_label"], lang),
        "story": tr["story"],
        "eating_tip": tr["eating_tip"],
        "allergens": fb["allergens"].get(lang, fb["allergens"]["vi"]),
    }


def _offline_chat_reply(question: str, language: str) -> str:
    q = question.lower()
    is_transport = any(k in q for k in ("xe", "taxi", "grab", "bus", "car", "transport", "move", "택시", "교통", "車", "移動"))
    is_food = any(k in q for k in ("ăn", "chay", "cay", "food", "spicy", "veg", "eat", "음식", "채식", "食事", "辛"))
    is_rain = any(k in q for k in ("mưa", "nắng", "thời tiết", "rain", "weather", "비", "날씨", "雨", "天気"))

    if is_transport:
        d = {
            "vi": "Từ sân bay Long Thành bạn nên đặt xe công nghệ hoặc taxi điện theo trục QL51 để đi nhanh và minh bạch giá cước. Với nhóm 3 đến 5 người, thuê xe khứ hồi theo giờ sẽ tiết kiệm hơn và tài xế chờ sẵn đúng giờ về.",
            "en": "App-based rides or electric taxis along Highway 51 are the smoothest way from Long Thanh Airport. For small groups, booking a round-trip hourly car ensures a driver waits right on time for your return.",
            "ko": "롱탄 공항에서 51번 국도를 따라 전기 택시나 호출 차량을 이용하는 것이 가장 편리합니다. 일행이 있다면 왕복 시간제 차량을 예약하시면 복귀 시간이 더욱 안전합니다.",
            "ja": "ロンタン空港からは国道51号線経由の配車アプリや電気タクシーが便利です。グループの場合は往復の時間貸し車両を予約すると戻りも安心です。",
        }
    elif is_food:
        d = {
            "vi": "Nếu bạn thích vị thanh đạm hoặc ít cay, gỏi bưởi Tân Triều (yêu cầu không ớt) và trái cây tươi bản địa là lựa chọn rất dễ ăn. Bạn cũng có thể báo trước nếu ăn chay hoặc dị ứng đậu phộng, hải sản.",
            "en": "For mild or lighter flavors, Tan Trieu pomelo salad (no chili) and fresh orchard fruit are easy favorites. Just mention vegetarian needs or peanut and shellfish allergies when ordering.",
            "ko": "담백하거나 맵지 않은 음식을 원하시면 탄찌에우 자몽 샐러드(고추 제외)와 신선한 현지 과일이 좋습니다. 채식이나 땅콩, 갑각류 알레르기는 미리 말씀해 주세요.",
            "ja": "さっぱりした味や辛さ控えめがお好みなら、タンチエウ産ポメロサラダ(唐辛子抜き)や地元フルーツがおすすめです。ベジタリアン対応やアレルギーも事前にお伝えください。",
        }
    elif is_rain:
        d = {
            "vi": "Khi trời mưa, bạn nên ưu tiên các không gian có mái che như xưởng gốm mỹ nghệ Biên Hòa, quán ẩm thực đặc sản hoặc thư giãn tại sảnh nhà ga và đặt quà OCOP giao tận cổng.",
            "en": "On rainy days, covered stops such as Bien Hoa pottery workshops, cozy culinary spots, or relaxing in the terminal with gate-delivered OCOP gifts work best.",
            "ko": "비가 오는 날에는 실내 체험이 가능한 비엔호아 도자기 공방이나 맛집, 또는 터미널 내 휴식과 OCOP 선물 주문이 가장 좋습니다.",
            "ja": "雨の日は屋根のあるビエンホア陶器工房や郷土料理店、あるいはターミナル内でのお土産受け取りプランが快適です。",
        }
    else:
        d = {
            "vi": "Bạn có thể giữ nguyên lịch trình hiện tại vì hệ thống đã trừ dư 60 phút an toàn. Nếu muốn ưu tiên trải nghiệm ngắn gọn, hãy chọn thêm mục Quà đặc sản giao tận cổng bay.",
            "en": "Your current itinerary already includes a 60-minute safety cushion. For an even lighter layover, you can browse cabin-friendly OCOP gifts delivered straight to your gate.",
            "ko": "현재 일정에는 이미 60분의 안전 여유 시간이 반영되어 있습니다. 더 가볍게 즐기시려면 탑승구 배달 OCOP 선물을 함께 확인해 보세요.",
            "ja": "現在のスケジュールにはすでに60分の安全余裕が含まれています。さらに身軽に過ごすなら、搭乗ゲートお届けのOCOPギフトもぜひご覧ください。",
        }
    return d.get(language, d["vi"])


async def ask_travel_assistant(
    question: str,
    language: str = "vi",
    layover_hours: float = 7.0,
    visa_eligible: bool = True,
) -> Tuple[str, Optional[str]]:
    lang_names = {"vi": "Vietnamese", "en": "English", "ko": "Korean", "ja": "Japanese"}
    prompt = (
        f"You are AeroTransit DongNai AI helping a transit passenger at Long Thanh Airport, Dong Nai, Vietnam. "
        f"Passenger layover: {layover_hours} hours. Can exit airport: {visa_eligible}. "
        f"Answer concisely in 2 to 3 friendly sentences in {lang_names.get(language, 'Vietnamese')}. "
        f"Never use the em-dash character.\nQuestion: {question}"
    )
    ai_text, model_used = await _call_gemini([{"text": prompt}], max_tokens=700)
    if ai_text:
        return ai_text, model_used
    return _offline_chat_reply(question, language), None
