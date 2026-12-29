# -*- coding: utf-8 -*-
"""
Dịch vụ AI trung tâm v4.0 (Gemini 4 Neon -> Gemini 3.1 Flash Lite -> Gemini 4 Helium, thinkingLevel="low").
Tích hợp tri thức đầy đủ 16 địa điểm/quán ăn Đồng Nai, 7 đặc sản OCOP, đồng hồ thực tế và lịch sử hội thoại.
Không sử dụng emoji và không sử dụng ký tự em-dash.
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


def _clean_text(text: str) -> str:
    """Loại bỏ em-dash và ký tự định dạng markdown thừa để hiển thị sạch cho mọi lứa tuổi."""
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
    """Tạo tóm tắt dữ liệu thực tế về 16 địa điểm/quán ăn & 7 quà OCOP để AI trả lời chuẩn xác."""
    cat = load_catalog()
    lines = ["VERIFIED DONG NAI & LONG THANH VENUES (distance from LTIA, hours, price, address, phone):"]
    for s in cat["destinations"]:
        hrs = "24/24" if s.get("is_24h") else f"{s['open_time']}-{s['close_time']}"
        ph = f" | Tel: {s['phone']}" if s.get("phone") else ""
        lines.append(
            f"- {_localize(s['name'], language)} ({s['distance_km']}km, {hrs}, ~{s['estimated_cost_vnd']:,} VND): "
            f"{_localize(s['ticket_note'], language)} | {_localize(s['address'], language)}{ph}"
        )
    lines.append("OCOP CABIN-READY GATE GIFTS (15-25 min delivery to boarding gate):")
    for p in cat["ocop_products"]:
        lines.append(f"- {_localize(p['name'], language)}: {p['price_vnd']:,} VND (~${p['price_usd']:.1f})")
    lines.append(
        "AIRPORT TIPS: Left-luggage lockers/counters operate at International Arrival Hall Level 1 (carry-on bags "
        "should be stored before micro-tours). Ride-hailing/electric taxis run along Highway 51 (QL51) to Long Thanh "
        "and Bien Hoa. Always depart back with at least 60 min buffer (75 min for relaxed/family pace)."
    )
    return "\n".join(lines)


async def _call_gemini(
    parts: List[Dict[str, Any]], max_tokens: int = 800
) -> Tuple[Optional[str], Optional[str]]:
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
                        return _clean_text(text), model_name
            except Exception:
                continue
    return None, None


def _offline_story(plan: Dict[str, Any], language: str) -> str:
    b = plan["budget"]
    spots = plan.get("selected_destinations", [])
    names = ", ".join(_localize(s["name"], language) for s in spots)
    total_str = f"{b.get('estimated_total_vnd', 0):,}".replace(",", ".")

    if plan["mode"] == "IN_TERMINAL_SAFE":
        copy = {
            "vi": f"Tính từ {b['arrival_time']} đến chuyến bay lúc {b['next_flight_time']}, nghỉ ngơi ngay trong nhà ga là lựa chọn an toàn nhất. Bạn có thể mở Ống kính AI khám phá đặc sản Đồng Nai hoặc đặt hộp Bưởi Tân Triều, Hạt điều rang muối giao tận cổng chờ trong 15 đến 25 phút.",
            "en": f"From {b['arrival_time']} to your {b['next_flight_time']} flight, unwinding inside the terminal is safest. Explore Dong Nai stories with AI Lens or order Tan Trieu pomelo and roasted cashews directly to your gate.",
            "ko": f"{b['arrival_time']}부터 {b['next_flight_time']} 항공편까지는 터미널 내 휴식이 가장 안전합니다. AI 렌즈와 탑승구 배달 OCOP 선물을 이용해 보세요.",
            "ja": f"{b['arrival_time']}から{b['next_flight_time']}発の便までは、空港内でのリラックスが最も安心です。AIレンズや搭乗ゲート配送のOCOP土産をご活用ください。",
        }
        return copy.get(language, copy["vi"])

    closed_note_vi = (
        f" Hệ thống đã tự lọc bỏ {plan['filtered_closed_count']} điểm đóng cửa ở khung giờ này."
        if plan.get("filtered_closed_count", 0) > 0
        else ""
    )
    copy = {
        "vi": f"Theo mốc giờ {b['arrival_time']}, các điểm đang mở cửa phù hợp nhất gồm {names}, tổng chi phí tham khảo khoảng {total_str}đ (gồm xe khứ hồi và ăn uống/vé).{closed_note_vi} Bạn cần lên xe quay về sân bay trước {b['must_return_depart_time']} để kịp chuyến lúc {b['next_flight_time']}.",
        "en": f"Starting at {b['arrival_time']}, the best open stops for you are {names} with an estimated budget of {b.get('estimated_total_vnd', 0):,} VND including round-trip ride. Simply depart back at {b['must_return_depart_time']} for your {b['next_flight_time']} flight.",
        "ko": f"{b['arrival_time']} 기준 운영 중인 최적 코스는 {names}이며 왕복 교통 포함 예상 비용은 약 {b.get('estimated_total_vnd', 0):,} VND입니다. {b['must_return_depart_time']}에 공항으로 출발하세요.",
        "ja": f"{b['arrival_time']}時点で営業中の最適コースは{names}（往復交通費込み目安 {b.get('estimated_total_vnd', 0):,} VND）です。{b['must_return_depart_time']}までに空港へ向かってください。",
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
        }
        for s in plan.get("selected_destinations", [])
    ]
    prompt = (
        f"You are AeroTransit DongNai AI at Long Thanh International Airport (LTIA), Vietnam. "
        f"Write 2 to 3 crisp, friendly, practical sentences in {lang_names.get(language, 'Vietnamese')}. "
        f"Never use the em-dash character or markdown bold symbols. "
        f"Briefly explain why these open stops fit the traveler's real clock time, pace, and estimated budget.\n"
        f"Current/arrival clock: {b['arrival_time']} | Next flight: {b['next_flight_time']}\n"
        f"Must depart back: {b['must_return_depart_time']} | Safety buffer: {b['safety_buffer_minutes']} min\n"
        f"Pace: {pace} | Preferences: {interests or []}\n"
        f"Estimated total cost: {b.get('estimated_total_vnd', 0):,} VND\n"
        f"Closed venues automatically filtered out: {plan.get('filtered_closed_count', 0)}\n"
        f"Selected open stops: {json.dumps(spots_info, ensure_ascii=False)}"
    )
    ai_text, model_used = await _call_gemini([{"text": prompt}], max_tokens=650)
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
            "icon_key": sample.get("icon_key", "dining"),
            "image": sample.get("image", ""),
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
                    "icon_key": "camera",
                    "title": _clean_text(str(parsed.get("title", ""))),
                    "category_label": _clean_text(str(parsed.get("category_label", ""))),
                    "story": _clean_text(str(parsed.get("story", ""))),
                    "eating_tip": _clean_text(str(parsed.get("eating_tip", ""))),
                    "allergens": [_clean_text(str(a)) for a in (parsed.get("allergens") or [])],
                    "ai_live": bool(model_used),
                    "ai_model": model_used,
                }
            except Exception:
                pass

    fb = samples[0]
    tr = fb["translations"].get(lang, fb["translations"]["vi"])
    return {
        "icon_key": fb.get("icon_key", "dining"),
        "image": fb.get("image", ""),
        "title": tr["title"],
        "category_label": _localize(fb["category_label"], lang),
        "story": tr["story"],
        "eating_tip": tr["eating_tip"],
        "allergens": fb["allergens"].get(lang, fb["allergens"]["vi"]),
    }


def _offline_chat_reply(question: str, language: str) -> str:
    q = question.lower()
    is_luggage = any(k in q for k in ("hành lý", "vali", "tủ", "gửi đồ", "luggage", "bag", "locker", "수하물", "짐", "荷物"))
    is_family = any(k in q for k in ("lớn tuổi", "bà", "ông", "bé", "trẻ em", "gia đình", "elderly", "senior", "kid", "family", "부모", "가족", "子連", "高齢"))
    is_transport = any(k in q for k in ("xe", "taxi", "grab", "bus", "car", "giá xe", "transport", "택시", "교통", "車", "移動"))
    is_rain = any(k in q for k in ("mưa", "nắng", "thời tiết", "rain", "weather", "비", "날씨", "雨", "天気"))
    is_food = any(k in q for k in ("ăn", "quán", "chay", "cay", "dê", "gỏi", "food", "eat", "veg", "음식", "식당", "食事"))

    if is_luggage:
        d = {
            "vi": "Bạn nên gửi vali lớn tại khu vực giữ hành lý tầng 1 sảnh đến quốc tế trước khi rời sân bay để di chuyển nhẹ nhàng hơn. Chỉ mang theo túi nhỏ đựng giấy tờ, sạc dự phòng và quà gọn nhẹ.",
            "en": "Drop large suitcases at the left-luggage counter on Level 1 of the arrival hall before stepping out. Carry only a small daypack with documents and essentials.",
            "ko": "외출 전 입국장 1층 수하물 보관소에 큰 가방을 맡기고 여권과 필수품만 챙겨 가볍게 이동하세요.",
            "ja": "大きな荷物は到着ロビー1階の荷物預かり所へ預け、パスポートなど最小限で身軽にお出かけください。",
        }
    elif is_family:
        d = {
            "vi": "Đi cùng người lớn tuổi hoặc trẻ nhỏ, bạn nên bật nhịp độ Thong thả (cộng thêm 15 phút dự phòng) và ưu tiên Văn miếu Trấn Biên, Chùa Ông, Vườn Xoài hoặc dùng bữa tại Long Thành Quán vì đường phẳng, nhiều bóng râm và ít phải đi bộ xa.",
            "en": "For seniors or kids, pick Relaxed pace (+15 min extra cushion) and flat shaded stops like Tran Bien Temple, Chua Ong, Vuon Xoai, or Long Thanh Quan (6 AM to 10 PM).",
            "ko": "어르신이나 아이와 함께라면 여유 모드(+15분)를 선택하고 쩐비엔 문묘, 쭈아옹, 브언쏘아이, 롱탄 꽌 등 평탄한 코스를 추천합니다.",
            "ja": "ご年配の方やお子様連れには、ゆったりペース(+15分余裕)と平坦なチャンビエン文廟、チュオンオン古廟、ロンタンクアンが安心です。",
        }
    elif is_transport:
        d = {
            "vi": "Từ sân bay Long Thành bạn nên đặt taxi điện hoặc xe công nghệ dọc trục QL51. Đi quán ăn Long Thành (10 đến 12 km) khoảng 150.000đ mỗi chiều; đi Biên Hòa (35 đến 40 km) khoảng 480.000đ đến 560.000đ mỗi chiều. Đi nhóm 3 đến 4 người nên thuê xe khứ hồi theo giờ.",
            "en": "Electric taxis or ride-hailing cars along Highway 51 are fastest and transparent. Long Thanh eateries (10 to 12 km) cost roughly 150,000 VND each way; Bien Hoa (35 to 40 km) runs about 480,000 to 560,000 VND each way.",
            "ko": "51번 국도 경유 전기 택시나 호출 차량이 빠르고 투명합니다. 롱탄 식당은 편도 약 150,000 VND, 비엔호아는 약 480,000~560,000 VND 수준입니다.",
            "ja": "国道51号線経由の電気タクシーや配車アプリが便利です。ロンタン市内へ片道約150,000 VND、ビエンホアへ約480,000〜560,000 VNDが目安です。",
        }
    elif is_rain:
        d = {
            "vi": "Trời mưa bạn nên ghé Làng Gốm Biên Hòa (có xưởng mái che), Đặc sản Dê tươi Cường Dê (mở tới 1h sáng), Hẻm Khói Garden hoặc nghỉ tại nhà ga và đặt Bưởi Tân Triều, Hạt điều rang muối giao tận cổng.",
            "en": "On rainy days, pick covered venues such as Bien Hoa Pottery workshops, Hem Khoi Garden, Cuong De (open until 1 AM), or relax inside the terminal with gate-delivered OCOP gifts.",
            "ko": "비가 오면 실내 비엔호아 도자기 공방, 헴코이 가든, 꾸엉제(새벽 1시까지), 또는 터미널 내 OCOP 배달을 추천합니다.",
            "ja": "雨の日は屋根のあるビエンホア陶芸工房、ヘムコイガーデン、クオンゼー(深夜1時まで)、または空港内OCOP配送が快適です。",
        }
    elif is_food:
        d = {
            "vi": "Gần sân bay nhất có Long Thành Quán (6h đến 22h, dễ ăn), Hẻm Khói Garden (10h đến 23h), Bơ Nướng Long Thành (16h đến 23h, 4.9/5 sao) và Cường Dê (11h đến 1h sáng, SĐT 0838 856 789). Bạn có thể báo quán giảm cay hoặc bỏ đậu phộng nếu dị ứng.",
            "en": "Closest dining spots: Long Thanh Quan (6 AM to 10 PM), Hem Khoi Garden (10 AM to 11 PM), Bo Nuong (4 PM to 11 PM, 4.9/5), and Cuong De (11 AM to 1 AM, tel 0838 856 789).",
            "ko": "공항 인근 맛집으로 롱탄 꽌(06~22시), 헴코이 가든(10~23시), 버능(16~23시, 4.9/5), 꾸엉제(11~01시, 0838 856 789)가 있습니다.",
            "ja": "空港周辺ではロンタンクアン(6〜22時)、ヘムコイガーデン(10〜23時)、ボーヌオン(16〜23時)、クオンゼー(11〜翌1時)がおすすめです。",
        }
    else:
        d = {
            "vi": "Lịch trình của bạn đã đồng bộ giờ thực tế và giữ sẵn tối thiểu 60 phút dự phòng. Bạn có thể hỏi cụ thể về giá vé, giờ mở cửa, địa chỉ, số điện thoại quán hoặc đổi sang phương án đi cùng gia đình.",
            "en": "Your schedule syncs with the real clock and locks at least a 60-minute buffer. Feel free to ask about ticket prices, exact hours, phone numbers, or family-friendly swaps.",
            "ko": "일정이 현재 시각과 동기화되어 최소 60분 여유를 확보합니다. 입장료, 영업시간, 연락처, 가족 코스 변경 등 편하게 질문하세요.",
            "ja": "スケジュールは現在時刻に連動し、60分以上の余裕を確保しています。料金や営業時間、電話番号、家族向け調整などお気軽にご質問ください。",
        }
    return d.get(language, d["vi"])


async def ask_travel_assistant(
    question: str,
    language: str = "vi",
    layover_hours: float = 7.0,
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
    hist_lines = []
    for item in (history or [])[-6:]:
        role = "Traveler" if item.get("role") == "user" else "Assistant"
        hist_lines.append(f"{role}: {str(item.get('text', ''))[:240]}")
    hist_str = "\n".join(hist_lines) if hist_lines else "None"

    prompt = (
        f"You are AeroTransit DongNai AI Concierge helping a passenger at Long Thanh International Airport (LTIA), Vietnam.\n"
        f"Language: Reply warmly and clearly in {lang_names.get(language, 'Vietnamese')}.\n"
        f"Formatting rules: Plain clear text (3 to 5 concise sentences, or short '-' lines when listing stops/prices). "
        f"NEVER use em-dash characters or markdown '**' bold stars.\n"
        f"Accuracy rules: Cite real addresses, opening hours, ticket prices, or phone numbers ONLY from the verified catalog below.\n\n"
        f"PASSENGER STATUS:\n"
        f"- Real clock time (GMT+7): {current_time or 'unknown'}\n"
        f"- Layover duration: {layover_hours} hours | Can exit airport: {visa_eligible}\n"
        f"- Travel pace: {pace} | Preferences: {interests or []}\n"
        f"- Active plan: {plan_str}\n\n"
        f"RECENT CHAT:\n{hist_str}\n\n"
        f"{catalog_digest}\n\n"
        f"PASSENGER QUESTION: {question}"
    )
    ai_text, model_used = await _call_gemini([{"text": prompt}], max_tokens=850)
    if ai_text:
        return ai_text, model_used
    return _offline_chat_reply(question, language), None
