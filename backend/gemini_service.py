# -*- coding: utf-8 -*-
"""
Kết nối Gemini API (Text & Vision) + Chế độ Smart Offline Fallback.

Chú thích cho sinh viên năm 2:
- Nếu nhóm đã dán Gemini API Key miễn phí -> Web gọi AI thật của Google (gemini-2.5-flash).
- Nếu chưa có API Key hoặc mất mạng lúc thuyết trình Chung kết -> Tự động chuyển sang
  câu trả lời thông minh dựng sẵn từ dữ liệu Đồng Nai để Demo LUÔN MƯỢT 100%, không bao giờ lỗi!
"""

from __future__ import annotations

import json
import os
from typing import Any, Dict, Optional

import httpx

from backend.engine import load_catalog

GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"


def _resolve_api_key(user_api_key: Optional[str]) -> Optional[str]:
    key = (user_api_key or "").strip() or os.environ.get("GEMINI_API_KEY", "").strip()
    return key if len(key) >= 15 else None


def _build_offline_story(plan: Dict[str, Any], language: str) -> str:
    mode = plan["mode"]
    b = plan["budget"]
    spots = plan.get("selected_destinations", [])
    spot_names = ", ".join(s["name_vi"] if language == "vi" else s["name_en"] for s in spots)

    if mode == "IN_TERMINAL_SAFE":
        templates = {
            "vi": (
                f"Hệ thống Safe-Return đã kích hoạt chế độ bảo vệ giờ bay cho chuyến bay lúc {b['next_flight_time']}. "
                f"Thay vì mạo hiểm ra khỏi nhà ga, bạn có thể khám phá câu chuyện văn hóa Đồng Nai ngay tại sảnh và "
                f"đặt trước quà OCOP (bưởi Tân Triều, gốm mini Biên Hòa, trái cây sấy) giao tận cổng chờ chỉ trong 15–25 phút."
            ),
            "en": (
                f"Safe-Return Protection is active for your {b['next_flight_time']} flight. Rather than risking traffic delays outside "
                f"Long Thanh Airport, enjoy our multilingual Dong Nai heritage guide inside the terminal and order carry-on-ready "
                f"OCOP gifts delivered right to your boarding gate in 15–25 minutes."
            ),
            "ko": (
                f"{b['next_flight_time']} 항공편 보호를 위해 터미널 내 안전 모드가 활성화되었습니다. "
                f"공항 밖으로 이동하는 위험 없이 동나이 문화 스토리와 기내 반입 가능한 OCOP 특산품을 탑승구에서 편하게 받아보세요."
            ),
            "ja": (
                f"{b['next_flight_time']}発のフライトを守るため、ターミナル内セーフモードを有効にしました。"
                f"空港外での遅延リスクを避けつつ、ドンナイ文化ガイドや機内持ち込み対応のOCOP名産品を搭乗ゲートでお受け取りいただけます。"
            ),
        }
        return templates.get(language, templates["vi"])

    templates = {
        "vi": (
            f"Với chuyến hạ cánh lúc {b['arrival_time']} và giờ bay kế tiếp {b['next_flight_time']}, "
            f"AeroTransit AI đề xuất hành trình Vành đai {plan['allowed_ring']} gồm: {spot_names}. "
            f"Toàn bộ khoảng cách đã được kiểm chứng qua dữ liệu Local RAG Đồng Nai; bạn chỉ cần lên xe quay lại sân bay "
            f"đúng mốc {b['must_return_depart_time']} để đảm bảo an toàn tuyệt đối với {b['safety_buffer_minutes']} phút dự phòng cứng."
        ),
        "en": (
            f"Landing at {b['arrival_time']} with your onward flight at {b['next_flight_time']}, "
            f"AeroTransit AI curates a verified Ring-{plan['allowed_ring']} micro-tour featuring: {spot_names}. "
            f"Simply depart back to Long Thanh Airport by {b['must_return_depart_time']} to keep your full "
            f"{b['safety_buffer_minutes']}-minute hard safety buffer intact."
        ),
        "ko": (
            f"{b['arrival_time']} 도착, 다음 비행기 {b['next_flight_time']} 일정에 맞춘 링-{plan['allowed_ring']} 추천 코스입니다: {spot_names}. "
            f"{b['must_return_depart_time']}에 공항으로 출발하시면 {b['safety_buffer_minutes']}분 안전 여유 시간을 확보할 수 있습니다."
        ),
        "ja": (
            f"{b['arrival_time']}着・次のフライト{b['next_flight_time']}発に最適化したリング{plan['allowed_ring']}の安全ルートです：{spot_names}。"
            f"{b['must_return_depart_time']}に空港へ戻れば、{b['safety_buffer_minutes']}分の余裕時間を確実に確保できます。"
        ),
    }
    return templates.get(language, templates["vi"])


async def generate_ai_storytelling(
    plan: Dict[str, Any],
    language: str = "vi",
    api_key: Optional[str] = None,
) -> Dict[str, Any]:
    """Sinh lời tư vấn cá nhân hóa từ Gemini API (nếu có key) hoặc fallback mượt mà."""
    resolved_key = _resolve_api_key(api_key)
    if not resolved_key:
        return {
            "text": _build_offline_story(plan, language),
            "engine": "OFFLINE_SMART_FALLBACK",
        }

    lang_names = {"vi": "tiếng Việt", "en": "English", "ko": "Korean", "ja": "Japanese"}
    target_lang = lang_names.get(language, "tiếng Việt")
    spots_info = [
        {"name": s["name_vi"], "distance_km": s["distance_km"], "highlight": s["highlights_vi"]}
        for s in plan.get("selected_destinations", [])
    ]

    prompt = (
        f"Bạn là trợ lý du lịch sân bay thông minh AeroTransit DongNai AI của Cảng HKQT Long Thành. "
        f"Hãy viết một đoạn tư vấn ngắn gọn, lịch sự, truyền cảm hứng (tối đa 3 câu) bằng ngôn ngữ: {target_lang}. "
        f"QUY TẮC BẮT BUỘC: Chỉ được nhắc đến đúng các địa điểm có trong dữ liệu sau, tuyệt đối không bịa thêm địa điểm khác.\n"
        f"- Chế độ: {plan['mode_label']}\n"
        f"- Giờ hạ cánh: {plan['budget']['arrival_time']} | Giờ bay kế tiếp: {plan['budget']['next_flight_time']}\n"
        f"- Giờ bắt buộc lên xe về sân bay: {plan['budget']['must_return_depart_time']}\n"
        f"- Danh sách địa điểm Local RAG: {json.dumps(spots_info, ensure_ascii=False)}"
    )

    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.4, "maxOutputTokens": 260},
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(f"{GEMINI_ENDPOINT}?key={resolved_key}", json=payload)
            resp.raise_for_status()
            data = resp.json()
            text = data["candidates"][0]["content"]["parts"][0]["text"].strip()
            return {"text": text, "engine": "GEMINI_2_5_FLASH_LIVE"}
    except Exception:
        return {
            "text": _build_offline_story(plan, language),
            "engine": "OFFLINE_SMART_FALLBACK",
        }


async def analyze_culture_image(
    sample_id: Optional[str] = None,
    image_base64: Optional[str] = None,
    mime_type: str = "image/jpeg",
    language: str = "vi",
    api_key: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Nhận diện món ăn / sản phẩm văn hóa Đồng Nai qua ảnh thật (Gemini Vision)
    hoặc phân tích tức thời 4 mẫu chuẩn trong kho dữ liệu Local RAG.
    """
    catalog = load_catalog()
    samples = catalog["culture_lens_samples"]

    # Trường hợp 1: Người dùng chọn 1 thẻ mẫu (hoặc demo nhanh)
    if sample_id and not image_base64:
        sample = next((s for s in samples if s["id"] == sample_id), samples[0])
        tr = sample["translations"].get(language, sample["translations"]["vi"])
        return {
            "engine": "LOCAL_CULTURE_RAG_DEMO",
            "title": tr["title"],
            "category_label": sample["category_label"],
            "story": tr["story"],
            "eating_tip": tr["eating_tip"],
            "allergens": sample["allergens"],
            "icon": sample["icon"],
        }

    # Trường hợp 2: Có tải ảnh thật lên VÀ có Gemini API Key hợp lệ
    resolved_key = _resolve_api_key(api_key)
    if image_base64 and resolved_key:
        lang_names = {"vi": "Vietnamese", "en": "English", "ko": "Korean", "ja": "Japanese"}
        target_lang = lang_names.get(language, "Vietnamese")
        prompt = (
            f"Analyze this image for an international traveler at Long Thanh Airport, Dong Nai, Vietnam. "
            f"Identify if it is Vietnamese food, craft/pottery, fruit, sign, or souvenir. "
            f"Reply STRICTLY as a JSON object (no markdown fences) written in {target_lang} with keys: "
            f'"title" (string), "category_label" (string), "story" (2-3 cultural sentences), '
            f'"eating_tip" (1 practical tip), "allergens" (array of strings listing food allergens or saying none).'
        )
        # Bỏ prefix data:image/...;base64, nếu frontend gửi kèm
        clean_b64 = image_base64.split(",", 1)[1] if "," in image_base64 else image_base64
        payload = {
            "contents": [{
                "parts": [
                    {"text": prompt},
                    {"inline_data": {"mime_type": mime_type, "data": clean_b64}},
                ]
            }],
            "generationConfig": {"temperature": 0.3, "maxOutputTokens": 450},
        }
        try:
            async with httpx.AsyncClient(timeout=18.0) as client:
                resp = await client.post(f"{GEMINI_ENDPOINT}?key={resolved_key}", json=payload)
                resp.raise_for_status()
                data = resp.json()
                raw = data["candidates"][0]["content"]["parts"][0]["text"].strip()
                raw = raw.removeprefix("```json").removeprefix("```").removesuffix("```").strip()
                parsed = json.loads(raw)
                return {
                    "engine": "GEMINI_VISION_LIVE",
                    "title": parsed.get("title", "Sản phẩm văn hóa địa phương"),
                    "category_label": parsed.get("category_label", "AI Vision Result"),
                    "story": parsed.get("story", ""),
                    "eating_tip": parsed.get("eating_tip", ""),
                    "allergens": parsed.get("allergens", ["Không xác định"]),
                    "icon": "📷",
                }
        except Exception:
            pass

    # Trường hợp 3: Tải ảnh lên nhưng chưa nhập API Key -> trả về mẫu fallback kèm hướng dẫn thân thiện
    fallback = samples[0]
    tr = fallback["translations"].get(language, fallback["translations"]["vi"])
    return {
        "engine": "OFFLINE_VISION_FALLBACK",
        "title": tr["title"] + " (Chế độ mô phỏng offline)",
        "category_label": "Mẫu mô phỏng (chưa gắn Gemini API Key)",
        "story": tr["story"],
        "eating_tip": "Mẹo: Nhấn nút “Cấu hình Gemini API” ở góc phải trên và dán key miễn phí để AI nhận diện ảnh thực tế của bạn!",
        "allergens": fallback["allergens"],
        "icon": fallback["icon"],
    }
