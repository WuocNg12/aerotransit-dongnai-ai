# -*- coding: utf-8 -*-
"""
Safe-Return Time-Budget Engine & Local RAG filter (Team AEROTRANSIT, DNTU).
Hỗ trợ đầy đủ 4 ngôn ngữ: vi, en, ko, ja. Không sử dụng ký tự em-dash.
"""

from __future__ import annotations

import json
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Dict, List

DATA_PATH = Path(__file__).resolve().parent.parent / "docs" / "data" / "dongnai_data.json"


def load_catalog() -> Dict[str, Any]:
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def _hhmm(dt: datetime) -> str:
    return dt.strftime("%H:%M")


def _localize(obj: Any, lang: str) -> str:
    if isinstance(obj, dict):
        return obj.get(lang) or obj.get("vi") or next(iter(obj.values()), "")
    return str(obj or "")


def _timeline_copy(lang: str) -> Dict[str, str]:
    copies = {
        "vi": {
            "in_1_t": "Thư giãn và khám phá văn hóa Đồng Nai tại sảnh",
            "in_1_d": "Mở mục Ống kính Ẩm thực AI để đọc câu chuyện ẩm thực, làng nghề bằng 4 ngôn ngữ.",
            "in_2_t": "Đặt đặc sản OCOP giao tận cổng chờ bay",
            "in_2_d": "Bưởi Tân Triều, gốm Biên Hòa mini, trái cây sấy chuẩn xách tay, giao trong 15 đến 25 phút.",
            "in_3_t": "Có mặt tại cửa ra máy bay",
            "in_3_d": "Thảnh thơi lên chuyến bay kế tiếp với sự an tâm trọn vẹn.",
            "r_imm_t": "Hạ cánh và làm thủ tục tại Sân bay Long Thành",
            "r_imm_d": "Dự trù {m} phút cho thủ tục {ft}.",
            "ft_dom": "nội địa",
            "ft_int": "nhập cảnh quốc tế",
            "r_go_t": "Di chuyển đến {name}",
            "r_go_d": "Khoảng {km} km ({m} phút đi xe, đã tính dự phòng giao thông).",
            "r_visit_t": "Khám phá: {name}",
            "r_hop_t": "Chuyển sang {name}",
            "r_hop_d": "Chặng nối ngắn giữa hai điểm cùng khu vực Đồng Nai.",
            "r_ret_time": "{t} (Cần khởi hành)",
            "r_ret_t": "Lên xe quay về Sân bay Long Thành",
            "r_ret_d": "Về tới sân bay khoảng {t}, còn trọn vẹn thời gian làm thủ tục.",
            "r_end_t": "Qua cửa an ninh và lên chuyến bay kế tiếp",
            "r_end_d": "Đã giữ sẵn {s} phút an ninh cùng {b} phút dự phòng an toàn.",
            "reason_visa": "Bạn đang chọn chế độ ở trong nhà ga (chưa có Visa hoặc muốn nghỉ ngơi tại sảnh).",
            "reason_short": "Quỹ thời gian dưới 4,5 giờ chưa đủ thoải mái để rời sân bay.",
            "reason_tight": "Sau khi trừ thủ tục sân bay và dự phòng giao thông, thời gian còn lại khá sát.",
        },
        "en": {
            "in_1_t": "Unwind with Dong Nai stories inside the terminal",
            "in_1_d": "Open AI Food Lens to explore local dishes and ceramics in 4 languages.",
            "in_2_t": "Order OCOP gifts straight to your boarding gate",
            "in_2_d": "Cabin-friendly Tan Trieu pomelo, mini ceramics, and dried fruit delivered in 15 to 25 minutes.",
            "in_3_t": "Arrive comfortably at your boarding gate",
            "in_3_d": "Board your onward flight relaxed with zero delay risk.",
            "r_imm_t": "Land and clear procedures at Long Thanh Airport",
            "r_imm_d": "Allows {m} minutes for {ft} processing.",
            "ft_dom": "domestic arrival",
            "ft_int": "international immigration",
            "r_go_t": "Head to {name}",
            "r_go_d": "About {km} km ({m} min drive including traffic buffer).",
            "r_visit_t": "Explore: {name}",
            "r_hop_t": "Transfer to {name}",
            "r_hop_d": "Short scenic hop within the same Dong Nai area.",
            "r_ret_time": "{t} (Depart now)",
            "r_ret_t": "Depart back to Long Thanh Airport",
            "r_ret_d": "Reach the terminal around {t} with ample time for checks.",
            "r_end_t": "Clear security and board your next flight",
            "r_end_d": "Includes {s} min for security and a {b} min safety cushion.",
            "reason_visa": "Terminal-only mode is active (no entry visa or resting inside).",
            "reason_short": "Under 4.5 hours is best spent comfortably inside the terminal.",
            "reason_tight": "After airport checks and traffic buffer, remaining time is tight.",
        },
        "ko": {
            "in_1_t": "터미널에서 동나이 문화 스토리 즐기기",
            "in_1_d": "AI 미식 렌즈로 현지 음식과 도자기 이야기를 4개 국어로 만나보세요.",
            "in_2_t": "탑승구로 OCOP 특산품 바로 주문하기",
            "in_2_d": "기내 반입 가능한 자몽, 미니 도자기, 건과일을 15~25분 내로 받아보세요.",
            "in_3_t": "여유롭게 탑승구 도착하기",
            "in_3_d": "지연 걱정 없이 편안하게 다음 항공편에 탑승하세요.",
            "r_imm_t": "롱탄 공항 도착 및 수속 진행",
            "r_imm_d": "{ft} 수속 시간 {m}분이 반영되어 있습니다.",
            "ft_dom": "국내선",
            "ft_int": "국제선 입국",
            "r_go_t": "{name}(으)로 이동",
            "r_go_d": "약 {km}km (교통 여유 포함 약 {m}분 소요).",
            "r_visit_t": "방문: {name}",
            "r_hop_t": "{name}(으)로 이동",
            "r_hop_d": "인근 동나이 명소 간 짧은 이동 구간입니다.",
            "r_ret_time": "{t} (필수 출발)",
            "r_ret_t": "롱탄 공항으로 복귀 출발",
            "r_ret_d": "약 {t} 공항 도착 예정으로 수속 시간이 충분합니다.",
            "r_end_t": "보안 검색 통과 및 다음 항공편 탑승",
            "r_end_d": "보안 수속 {s}분과 안전 여유 {b}분이 확보되어 있습니다.",
            "reason_visa": "터미널 전용 모드가 선택되어 공항 내부 휴식을 추천합니다.",
            "reason_short": "4.5시간 미만 환승은 공항 내에서 여유롭게 쉬는 것이 가장 안전합니다.",
            "reason_tight": "수속과 교통 여유를 빼면 외부 체험 시간이 다소 촉박합니다.",
        },
        "ja": {
            "in_1_t": "ターミナル内でドンナイ文化ストーリーを満喫",
            "in_1_d": "AIグルメレンズで郷土料理や陶器の物語を4言語で閲覧できます。",
            "in_2_t": "OCOP名産品を搭乗ゲートへお届け注文",
            "in_2_d": "機内持ち込み対応のポメロや陶器、ドライフルーツを15〜25分でお届けします。",
            "in_3_t": "ゆとりを持って搭乗ゲートに到着",
            "in_3_d": "遅延の心配なく安心して次のフライトへご搭乗いただけます。",
            "r_imm_t": "ロンタン空港到着と手続き",
            "r_imm_d": "{ft}の手続きとして{m}分を見込んでいます。",
            "ft_dom": "国内線",
            "ft_int": "国際線入国",
            "r_go_t": "{name}へ移動",
            "r_go_d": "約{km}km（渋滞余裕を含め車で約{m}分）。",
            "r_visit_t": "観光: {name}",
            "r_hop_t": "{name}へ移動",
            "r_hop_d": "同じドンナイエリア内の短い移動区間です。",
            "r_ret_time": "{t} (出発目安)",
            "r_ret_t": "ロンタン空港へ出発",
            "r_ret_d": "{t}頃に空港到着予定で、手続き時間も十分です。",
            "r_end_t": "保安検査を通過して次の便へ搭乗",
            "r_end_d": "保安検査{s}分と安全余裕{b}分をしっかり確保しています。",
            "reason_visa": "ターミナル内滞在モードが選択されているため、空港内でのリラックスをご提案します。",
            "reason_short": "4.5時間未満の乗り継ぎは、空港内でゆっくり過ごすのが最も安心です。",
            "reason_tight": "手続きと移動の余裕を差し引くと、外出時間はやや短めになります。",
        },
    }
    return copies.get(lang, copies["vi"])


def calculate_time_budget(
    layover_hours: float,
    flight_type: str = "international",
    visa_eligible: bool = True,
    peak_traffic: bool = False,
    arrival_time_str: str = "09:00",
    interests: List[str] | None = None,
    buffer_minutes: int = 60,
    language: str = "vi",
) -> Dict[str, Any]:
    lang = language if language in ("vi", "en", "ko", "ja") else "vi"
    c = _timeline_copy(lang)
    catalog = load_catalog()
    destinations = catalog["destinations"]

    total_minutes = int(round(max(1.0, min(24.0, float(layover_hours))) * 60))
    t_imm = 20 if flight_type == "domestic" else 45
    t_sec = 50 if flight_type == "domestic" else 75
    alpha = 1.45 if peak_traffic else 1.15

    try:
        arr_dt = datetime.strptime(arrival_time_str, "%H:%M")
    except ValueError:
        arr_dt = datetime.strptime("09:00", "%H:%M")
    next_dt = arr_dt + timedelta(minutes=total_minutes)
    net_before_travel = total_minutes - (t_imm + t_sec) - buffer_minutes

    lock_reasons: List[str] = []
    if not visa_eligible:
        lock_reasons.append(c["reason_visa"])
    if layover_hours < 4.5:
        lock_reasons.append(c["reason_short"])
    if net_before_travel < 130 and not lock_reasons:
        lock_reasons.append(c["reason_tight"])

    selected_interests = [s for s in (interests or []) if s in ("eco", "culture", "food")] or ["eco", "culture", "food"]

    if lock_reasons:
        return {
            "mode": "IN_TERMINAL_SAFE",
            "allowed_ring": 0,
            "lock_reasons": lock_reasons,
            "budget": {
                "total_minutes": total_minutes,
                "immigration_minutes": t_imm,
                "security_return_minutes": t_sec,
                "safety_buffer_minutes": buffer_minutes,
                "roundtrip_travel_minutes": 0,
                "experience_minutes": max(0, total_minutes - t_sec),
                "alpha_traffic": alpha,
                "arrival_time": _hhmm(arr_dt),
                "next_flight_time": _hhmm(next_dt),
                "must_return_depart_time": _hhmm(next_dt - timedelta(minutes=t_sec)),
            },
            "selected_destinations": [],
            "timeline": [
                {
                    "time": f"{_hhmm(arr_dt)} - {_hhmm(arr_dt + timedelta(minutes=25))}",
                    "title": c["in_1_t"],
                    "detail": c["in_1_d"],
                    "type": "terminal",
                },
                {
                    "time": f"{_hhmm(arr_dt + timedelta(minutes=25))} - {_hhmm(arr_dt + timedelta(minutes=60))}",
                    "title": c["in_2_t"],
                    "detail": c["in_2_d"],
                    "type": "ocop",
                },
                {
                    "time": _hhmm(next_dt - timedelta(minutes=45)),
                    "title": c["in_3_t"],
                    "detail": c["in_3_d"],
                    "type": "alert",
                },
            ],
        }

    max_ring = 1 if layover_hours <= 7.5 else (2 if layover_hours <= 14.5 else 3)
    candidates = [d for d in destinations if d["ring"] <= max_ring]
    preferred = [d for d in candidates if d["category"] in selected_interests]
    pool = preferred if preferred else candidates
    pool_sorted = sorted(
        pool,
        key=lambda d: (0 if d["ring"] == max_ring else 1, d["distance_km"] if max_ring == 1 else -d["visit_duration_minutes"]),
    )

    chosen: List[Dict[str, Any]] = []
    max_stops = 1 if max_ring == 1 else 3
    for spot in pool_sorted:
        if len(chosen) >= max_stops:
            break
        trial = chosen + [spot]
        max_oneway = max(s["travel_minutes_oneway"] for s in trial)
        intra = (len(trial) - 1) * 15
        rt = int(round((2 * max_oneway + intra) * alpha))
        visit = sum(s["visit_duration_minutes"] for s in trial)
        if rt + visit <= net_before_travel:
            chosen.append(spot)

    if not chosen:
        return calculate_time_budget(
            layover_hours=3.5,
            flight_type=flight_type,
            visa_eligible=visa_eligible,
            peak_traffic=peak_traffic,
            arrival_time_str=arrival_time_str,
            interests=interests,
            buffer_minutes=buffer_minutes,
            language=lang,
        )

    chosen = sorted(chosen, key=lambda d: d["distance_km"])
    max_oneway = max(s["travel_minutes_oneway"] for s in chosen)
    intra = (len(chosen) - 1) * 15
    outbound = int(round(chosen[0]["travel_minutes_oneway"] * alpha))
    return_trv = int(round(chosen[-1]["travel_minutes_oneway"] * alpha))
    total_rt = int(round((2 * max_oneway + intra) * alpha))
    total_visit = sum(s["visit_duration_minutes"] for s in chosen)

    ft_label = c["ft_dom"] if flight_type == "domestic" else c["ft_int"]
    cursor = arr_dt + timedelta(minutes=t_imm)
    timeline = [
        {
            "time": f"{_hhmm(arr_dt)} - {_hhmm(cursor)}",
            "title": c["r_imm_t"],
            "detail": c["r_imm_d"].format(m=t_imm, ft=ft_label),
            "type": "terminal",
        },
        {
            "time": f"{_hhmm(cursor)} - {_hhmm(cursor + timedelta(minutes=outbound))}",
            "title": c["r_go_t"].format(name=_localize(chosen[0]["name"], lang)),
            "detail": c["r_go_d"].format(km=chosen[0]["distance_km"], m=outbound),
            "type": "transit",
        },
    ]
    cursor = cursor + timedelta(minutes=outbound)

    for idx, spot in enumerate(chosen):
        end_v = cursor + timedelta(minutes=spot["visit_duration_minutes"])
        timeline.append({
            "time": f"{_hhmm(cursor)} - {_hhmm(end_v)}",
            "title": c["r_visit_t"].format(name=_localize(spot["name"], lang)),
            "detail": _localize(spot["highlights"], lang),
            "type": "spot",
        })
        cursor = end_v
        if idx < len(chosen) - 1:
            leg = int(round(15 * alpha))
            timeline.append({
                "time": f"{_hhmm(cursor)} - {_hhmm(cursor + timedelta(minutes=leg))}",
                "title": c["r_hop_t"].format(name=_localize(chosen[idx + 1]["name"], lang)),
                "detail": c["r_hop_d"],
                "type": "transit",
            })
            cursor = cursor + timedelta(minutes=leg)

    must_ret_dt = next_dt - timedelta(minutes=buffer_minutes + t_sec + return_trv)
    back_dt = must_ret_dt + timedelta(minutes=return_trv)
    timeline.append({
        "time": c["r_ret_time"].format(t=_hhmm(must_ret_dt)),
        "title": c["r_ret_t"],
        "detail": c["r_ret_d"].format(t=_hhmm(back_dt)),
        "type": "alert",
    })
    timeline.append({
        "time": f"{_hhmm(back_dt)} - {_hhmm(next_dt)}",
        "title": c["r_end_t"],
        "detail": c["r_end_d"].format(s=t_sec, b=buffer_minutes),
        "type": "terminal",
    })

    return {
        "mode": "OUTSIDE_MICRO_TOUR",
        "allowed_ring": max(s["ring"] for s in chosen),
        "lock_reasons": [],
        "budget": {
            "total_minutes": total_minutes,
            "immigration_minutes": t_imm,
            "security_return_minutes": t_sec,
            "safety_buffer_minutes": buffer_minutes,
            "roundtrip_travel_minutes": total_rt,
            "experience_minutes": total_visit,
            "alpha_traffic": alpha,
            "arrival_time": _hhmm(arr_dt),
            "next_flight_time": _hhmm(next_dt),
            "must_return_depart_time": _hhmm(must_ret_dt),
        },
        "selected_destinations": chosen,
        "timeline": timeline,
    }
