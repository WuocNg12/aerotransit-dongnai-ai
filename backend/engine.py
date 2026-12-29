# -*- coding: utf-8 -*-
"""
Safe-Return Time-Budget Engine v4.0 (Team AEROTRANSIT, DNTU).
Tích hợp đồng hồ thời gian thực GMT+7, kiểm tra giờ mở/đóng cửa thực tế,
nhịp độ người đi (Thong thả/Gia đình, Cân bằng, Năng động), ghép cặp trải nghiệm + ẩm thực
và dự toán chi phí tham khảo. Không dùng emoji và không dùng em-dash.
"""

from __future__ import annotations

import json
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional
from zoneinfo import ZoneInfo

DATA_PATH = Path(__file__).resolve().parent.parent / "docs" / "data" / "dongnai_data.json"
VALID_TAGS = ("eco", "food", "culture", "craft", "water", "cafe", "night", "souvenir")
VN_TZ = ZoneInfo("Asia/Ho_Chi_Minh")


def load_catalog() -> Dict[str, Any]:
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def _hhmm(dt: datetime) -> str:
    return dt.strftime("%H:%M")


def _parse_hhmm_minutes(s: str) -> int:
    try:
        h, m = s.split(":", 1)
        return int(h) * 60 + int(m)
    except Exception:
        return 0


def _localize(obj: Any, lang: str) -> str:
    if isinstance(obj, dict):
        return obj.get(lang) or obj.get("vi") or next(iter(obj.values()), "")
    return str(obj or "")


def _current_vn_hhmm() -> str:
    return datetime.now(VN_TZ).strftime("%H:%M")


def _is_spot_open(spot: Dict[str, Any], visit_start_dt: datetime, visit_end_dt: datetime) -> bool:
    """Kiểm tra điểm đến có mở cửa trọn vẹn trong khung giờ thực tế [visit_start, visit_end] hay không."""
    if spot.get("is_24h"):
        return True
    open_m = _parse_hhmm_minutes(spot.get("open_time", "00:00"))
    close_m = _parse_hhmm_minutes(spot.get("close_time", "23:59"))
    if spot.get("closes_next_day") or close_m <= open_m:
        close_m += 1440

    s_m = visit_start_dt.hour * 60 + visit_start_dt.minute
    e_m = s_m + max(1, int((visit_end_dt - visit_start_dt).total_seconds() // 60))

    # Thử cả 2 mốc ngày (trường hợp sau 0h sáng cho quán mở xuyên đêm tới 01:00)
    if open_m <= s_m and e_m <= close_m:
        return True
    if open_m <= s_m + 1440 and e_m + 1440 <= close_m:
        return True
    return False


def _format_hours_label(spot: Dict[str, Any], lang: str) -> str:
    if spot.get("is_24h"):
        return {"vi": "Mở cửa 24/24", "en": "Open 24/7", "ko": "24시간 운영", "ja": "24時間営業"}.get(lang, "24/7")
    return f"{spot.get('open_time', '07:00')} - {spot.get('close_time', '17:00')}"


def _timeline_copy(lang: str) -> Dict[str, str]:
    copies = {
        "vi": {
            "in_1_t": "Nghỉ ngơi thư giãn tại sảnh chờ và khu ẩm thực Nhà ga T1",
            "in_1_d": "Thưởng thức cà phê, ngắm đường băng hoặc bật chuông nhắc giờ ra cửa khởi hành ngay trên web.",
            "in_2_t": "Đặt giữ quà OCOP nhận nhanh tại Ki-ốt Nhà ga T1",
            "in_2_d": "Bưởi Tân Triều, hạt điều rang muối, gốm Biên Hòa mini lưu kho sẵn trong T1, bọc túi an ninh STEBs trong 5 đến 8 phút (tự khóa đơn trước giờ bay 45 phút).",
            "in_3_t": "Có mặt tại cửa ra máy bay",
            "in_3_d": "Thảnh thơi lên chuyến bay kế tiếp với sự an tâm trọn vẹn.",
            "r_imm_t": "Bắt đầu hành trình tại Sân bay Long Thành",
            "r_imm_d": "Dự trù {m} phút cho thủ tục {ft}.",
            "ft_dom": "nội địa",
            "ft_int": "nhập cảnh quốc tế",
            "r_go_t": "Di chuyển đến {name}",
            "r_go_d": "Khoảng {km} km ({m} phút đi xe, đã tính dự phòng giao thông).",
            "r_visit_t": "Trải nghiệm: {name}",
            "r_hop_t": "Chuyển sang {name}",
            "r_hop_d": "Chặng nối ngắn trong khu vực TP. Đồng Nai ({m} phút đi xe).",
            "r_ret_time": "{t} (Khởi hành về)",
            "r_ret_t": "Lên xe quay về Sân bay Long Thành",
            "r_ret_d": "Về tới sân bay khoảng {t}, còn trọn vẹn thời gian làm thủ tục.",
            "r_end_t": "Qua cửa an ninh và lên chuyến bay kế tiếp",
            "r_end_d": "Đã giữ sẵn {s} phút an ninh cùng {b} phút dự phòng an toàn.",
            "reason_visa": "Bạn đang chọn chế độ nghỉ trong nhà ga.",
            "reason_short": "Quỹ thời gian dưới 4,5 giờ chưa đủ thoải mái để rời sân bay.",
            "reason_tight": "Sau khi trừ thủ tục sân bay và dự phòng giao thông, thời gian còn lại khá sát.",
            "reason_closed": "Theo khung giờ thực tế hiện tại, các điểm tham quan ngoài trời phù hợp đã đóng cửa nên ở lại nhà ga hoặc ghé quán ăn gần sân bay là an toàn nhất.",
        },
        "en": {
            "in_1_t": "Relax at Terminal 1 lounge and dining hall",
            "in_1_d": "Enjoy coffee, watch the runway, or set a boarding-gate reminder right on this page.",
            "in_2_t": "Reserve OCOP gifts at Terminal 1 Click & Collect Kiosk",
            "in_2_d": "In-terminal stock sealed in STEBs security bags within 5 to 8 minutes. Auto-locks 45 minutes before departure with 100% free cancellation.",
            "in_3_t": "Arrive comfortably at your boarding gate",
            "in_3_d": "Board your onward flight relaxed with zero delay risk.",
            "r_imm_t": "Depart procedures at Long Thanh Airport",
            "r_imm_d": "Allows {m} minutes for {ft} processing.",
            "ft_dom": "domestic arrival",
            "ft_int": "international immigration",
            "r_go_t": "Head to {name}",
            "r_go_d": "About {km} km ({m} min drive including traffic buffer).",
            "r_visit_t": "Explore: {name}",
            "r_hop_t": "Transfer to {name}",
            "r_hop_d": "Short connecting ride in Dong Nai ({m} min drive).",
            "r_ret_time": "{t} (Depart now)",
            "r_ret_t": "Depart back to Long Thanh Airport",
            "r_ret_d": "Reach the terminal around {t} with ample time for checks.",
            "r_end_t": "Clear security and board your next flight",
            "r_end_d": "Includes {s} min for security and a {b} min safety cushion.",
            "reason_visa": "Terminal-only mode is selected.",
            "reason_short": "Under 4.5 hours is best spent comfortably inside the terminal.",
            "reason_tight": "After airport checks and traffic buffer, remaining time is tight.",
            "reason_closed": "Based on the current real clock, matching outdoor attractions are closed, so unwinding inside the terminal is the safest choice.",
        },
        "ko": {
            "in_1_t": "T1 라운지 및 식음료 구역에서 편안히 휴식하기",
            "in_1_d": "커피를 즐기거나 탑승구 이동 알림을 설정하고 여유롭게 대기하세요.",
            "in_2_t": "T1 터미널 OCOP 키오스크 사전 예약 및 빠른 수령",
            "in_2_d": "터미널 내 재고를 5~8분 내 STEBs 보안 봉투로 포장해 드립니다. 출발 45분 전 자동 마감, 변경 시 무료 취소.",
            "in_3_t": "여유롭게 탑승구 도착하기",
            "in_3_d": "지연 걱정 없이 편안하게 다음 항공편에 탑승하세요.",
            "r_imm_t": "롱탄 공항 수속 진행",
            "r_imm_d": "{ft} 수속 시간 {m}분이 반영되어 있습니다.",
            "ft_dom": "국내선",
            "ft_int": "국제선 입국",
            "r_go_t": "{name}(으)로 이동",
            "r_go_d": "약 {km}km (교통 여유 포함 약 {m}분 소요).",
            "r_visit_t": "방문: {name}",
            "r_hop_t": "{name}(으)로 이동",
            "r_hop_d": "인근 동나이 명소 간 이동 구간 ({m}분).",
            "r_ret_time": "{t} (필수 출발)",
            "r_ret_t": "롱탄 공항으로 복귀 출발",
            "r_ret_d": "약 {t} 공항 도착 예정으로 수속 시간이 충분합니다.",
            "r_end_t": "보안 검색 통과 및 다음 항공편 탑승",
            "r_end_d": "보안 수속 {s}분과 안전 여유 {b}분이 확보되어 있습니다.",
            "reason_visa": "터미널 체류 모드가 선택되었습니다.",
            "reason_short": "4.5시간 미만 환승은 공항 내에서 쉬는 것이 가장 안전합니다.",
            "reason_tight": "수속과 교통 여유를 빼면 외부 체험 시간이 촉박합니다.",
            "reason_closed": "현재 시각 기준 야외 명소 운영이 종료되어 터미널 내 휴식이 가장 안전합니다.",
        },
        "ja": {
            "in_1_t": "T1ラウンジ・飲食エリアでゆっくり休憩",
            "in_1_d": "コーヒーを楽しんだり、搭乗ゲートへの移動リマインダーを設定できます。",
            "in_2_t": "T1ターミナル OCOPキオスク事前取り置き受取",
            "in_2_d": "ターミナル内在庫を5〜8分でSTEBs保安袋に封入します。出発45分前に自動締切、変更時は無料キャンセル。",
            "in_3_t": "ゆとりを持って搭乗ゲートに到着",
            "in_3_d": "遅延の心配なく安心して次のフライトへご搭乗いただけます。",
            "r_imm_t": "ロンタン空港出発手続き",
            "r_imm_d": "{ft}の手続きとして{m}分を見込んでいます。",
            "ft_dom": "国内線",
            "ft_int": "国際線入国",
            "r_go_t": "{name}へ移動",
            "r_go_d": "約{km}km（渋滞余裕を含め車で約{m}分）。",
            "r_visit_t": "観光: {name}",
            "r_hop_t": "{name}へ移動",
            "r_hop_d": "同じドンナイエリア内の短い移動（{m}分）。",
            "r_ret_time": "{t} (出発目安)",
            "r_ret_t": "ロンタン空港へ出発",
            "r_ret_d": "{t}頃に空港到着予定で、手続き時間も十分です。",
            "r_end_t": "保安検査を通過して次の便へ搭乗",
            "r_end_d": "保安検査{s}分と安全余裕{b}分をしっかり確保しています。",
            "reason_visa": "ターミナル内滞在モードが選択されています。",
            "reason_short": "4.5時間未満の乗り継ぎは、空港内で過ごすのが最も安心です。",
            "reason_tight": "手続きと移動の余裕を差し引くと、外出時間はやや短めになります。",
            "reason_closed": "現在時刻では屋外観光地の営業が終了しているため、空港内滞在が最も安心です。",
        },
    }
    return copies.get(lang, copies["vi"])


def _score_spot(
    spot: Dict[str, Any],
    selected_interests: List[str],
    pace: str,
    visit_start_dt: datetime,
    max_ring: int,
    already_chosen: List[Dict[str, Any]],
) -> float:
    tags = spot.get("tags") or []
    matched = sum(1 for t in selected_interests if t in tags)
    score = matched * 35.0

    # Ưu tiên khoảng cách gần & an toàn hơn khi đi chậm (gia đình / người lớn tuổi)
    if pace == "relaxed":
        if "family" in tags:
            score += 24.0
        if tags == ["water"] or ("water" in tags and "family" not in tags):
            score -= 18.0
        score -= spot["distance_km"] * 0.45
    elif pace == "active":
        if spot["ring"] == max_ring:
            score += 14.0
        if "water" in tags or "night" in tags:
            score += 10.0

    # Căn theo bữa ăn thực tế
    hour = visit_start_dt.hour + visit_start_dt.minute / 60.0
    if ("food" in tags or "night" in tags) and ((11.0 <= hour <= 13.75) or (17.0 <= hour <= 22.5)):
        score += 22.0
    if "cafe" in tags and (13.5 <= hour <= 16.5):
        score += 12.0

    # Ghép cặp thông minh: nếu điểm đầu là cảnh quan / văn hóa thì ưu tiên ghép thêm quán ăn gần sân bay
    if already_chosen:
        first_tags = already_chosen[0].get("tags") or []
        has_food = any("food" in (x.get("tags") or []) for x in already_chosen)
        if not has_food and ("food" in tags or "night" in tags) and spot["ring"] == 1:
            score += 28.0
        if ("food" in first_tags and not any(t in first_tags for t in ("eco", "culture", "craft", "water"))) and (
            any(t in tags for t in ("eco", "culture", "craft", "water"))
        ):
            score += 24.0
        # Tránh lặp 2 điểm hoàn toàn giống nhau
        overlap = sum(1 for t in tags if t in first_tags)
        score -= overlap * 8.0
        # Tránh trùng ảnh minh họa nếu có phương án tốt khác
        if spot.get("image") in {x.get("image") for x in already_chosen}:
            score -= 10.0

    return score


def _safe_terminal_response(
    arr_dt: datetime,
    next_dt: datetime,
    total_minutes: int,
    t_imm: int,
    t_sec: int,
    buffer_minutes: int,
    alpha: float,
    lock_reasons: List[str],
    filtered_closed_count: int,
    pace: str,
    c: Dict[str, str],
) -> Dict[str, Any]:
    return {
        "mode": "IN_TERMINAL_SAFE",
        "allowed_ring": 0,
        "pace": pace,
        "filtered_closed_count": filtered_closed_count,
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
            "estimated_transport_vnd": 0,
            "estimated_venues_vnd": 0,
            "estimated_total_vnd": 0,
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


def calculate_time_budget(
    layover_hours: float,
    flight_type: str = "international",
    visa_eligible: bool = True,
    peak_traffic: bool = False,
    arrival_time_str: str = "now",
    interests: Optional[List[str]] = None,
    buffer_minutes: int = 60,
    language: str = "vi",
    pace: str = "balanced",
) -> Dict[str, Any]:
    lang = language if language in ("vi", "en", "ko", "ja") else "vi"
    pace_norm = pace if pace in ("relaxed", "balanced", "active") else "balanced"
    c = _timeline_copy(lang)
    catalog = load_catalog()
    destinations = catalog["destinations"]

    effective_buffer = buffer_minutes + (15 if pace_norm == "relaxed" else 0)
    total_minutes = int(round(max(1.0, min(24.0, float(layover_hours))) * 60))
    t_imm = 20 if flight_type == "domestic" else 45
    t_sec = 50 if flight_type == "domestic" else 75
    alpha = 1.45 if peak_traffic else 1.15

    time_input = (arrival_time_str or "now").strip()
    if time_input.lower() == "now":
        time_input = _current_vn_hhmm()
    try:
        arr_dt = datetime.strptime(time_input, "%H:%M")
    except ValueError:
        arr_dt = datetime.strptime(_current_vn_hhmm(), "%H:%M")

    next_dt = arr_dt + timedelta(minutes=total_minutes)
    net_before_travel = total_minutes - (t_imm + t_sec) - effective_buffer

    lock_reasons: List[str] = []
    if not visa_eligible:
        lock_reasons.append(c["reason_visa"])
    if layover_hours < 4.5:
        lock_reasons.append(c["reason_short"])
    if net_before_travel < 110 and not lock_reasons:
        lock_reasons.append(c["reason_tight"])

    selected_interests = [s for s in (interests or []) if s in VALID_TAGS] or ["eco", "food", "culture"]

    if lock_reasons:
        return _safe_terminal_response(
            arr_dt, next_dt, total_minutes, t_imm, t_sec, effective_buffer, alpha, lock_reasons, 0, pace_norm, c
        )

    max_ring = 1 if layover_hours <= 7.0 else (2 if layover_hours <= 11.5 else 3)
    if pace_norm == "relaxed":
        max_stops = 1 if layover_hours < 8.5 else 2
    elif pace_norm == "active":
        max_stops = 1 if layover_hours < 5.5 else (2 if layover_hours < 8.5 else 3)
    else:
        max_stops = 1 if layover_hours < 6.0 else (2 if layover_hours < 11.0 else 3)

    in_range = [d for d in destinations if d["ring"] <= max_ring]
    filtered_closed_count = 0

    chosen: List[Dict[str, Any]] = []
    cursor_sim = arr_dt + timedelta(minutes=t_imm)

    for _step in range(max_stops):
        best_spot = None
        best_score = -9999.0
        for spot in in_range:
            if any(x["id"] == spot["id"] for x in chosen):
                continue
            trial = chosen + [spot]
            max_oneway = max(s["travel_minutes_oneway"] for s in trial)
            intra = (len(trial) - 1) * 18
            rt = int(round((2 * max_oneway + intra) * alpha))
            visit_sum = sum(s["visit_duration_minutes"] for s in trial)
            if rt + visit_sum > net_before_travel:
                continue

            leg = int(round((spot["travel_minutes_oneway"] if not chosen else 18) * alpha))
            v_start = cursor_sim + timedelta(minutes=leg)
            v_end = v_start + timedelta(minutes=spot["visit_duration_minutes"])
            if not _is_spot_open(spot, v_start, v_end):
                if not chosen:
                    filtered_closed_count += 1
                continue

            sc = _score_spot(spot, selected_interests, pace_norm, v_start, max_ring, chosen)
            if sc > best_score:
                best_score = sc
                best_spot = spot

        if not best_spot:
            break
        leg_chosen = int(round((best_spot["travel_minutes_oneway"] if not chosen else 18) * alpha))
        cursor_sim = cursor_sim + timedelta(minutes=leg_chosen + best_spot["visit_duration_minutes"])
        chosen.append(best_spot)

    if not chosen:
        return _safe_terminal_response(
            arr_dt,
            next_dt,
            total_minutes,
            t_imm,
            t_sec,
            effective_buffer,
            alpha,
            [c["reason_closed"]],
            filtered_closed_count,
            pace_norm,
            c,
        )

    # Sắp xếp lộ trình hợp lý: ưu tiên điểm xa hơn trước rồi ăn uống/nghỉ gần sân bay khi quay về
    if len(chosen) >= 2:
        has_ring1_food = [s for s in chosen if s["ring"] == 1 and ("food" in s["tags"] or "night" in s["tags"])]
        others = [s for s in chosen if s not in has_ring1_food]
        if others and has_ring1_food:
            others.sort(key=lambda d: -d["distance_km"])
            chosen = others + has_ring1_food
        else:
            chosen.sort(key=lambda d: d["distance_km"])

    max_oneway = max(s["travel_minutes_oneway"] for s in chosen)
    max_dist_km = max(s["distance_km"] for s in chosen)
    intra = (len(chosen) - 1) * 18
    outbound = int(round(chosen[0]["travel_minutes_oneway"] * alpha))
    return_trv = int(round(chosen[-1]["travel_minutes_oneway"] * alpha))
    total_rt = int(round((2 * max_oneway + intra) * alpha))
    total_visit = sum(s["visit_duration_minutes"] for s in chosen)

    est_transport = int(round(max_dist_km * 2 * 14000, -4))
    est_venues = sum(int(s.get("estimated_cost_vnd", 0)) for s in chosen)
    est_total = est_transport + est_venues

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

    enriched_spots: List[Dict[str, Any]] = []
    for idx, spot in enumerate(chosen):
        end_v = cursor + timedelta(minutes=spot["visit_duration_minutes"])
        spot_copy = dict(spot)
        spot_copy["visit_window"] = f"{_hhmm(cursor)} - {_hhmm(end_v)}"
        spot_copy["hours_label"] = _format_hours_label(spot, lang)
        enriched_spots.append(spot_copy)

        timeline.append({
            "time": f"{_hhmm(cursor)} - {_hhmm(end_v)}",
            "title": c["r_visit_t"].format(name=_localize(spot["name"], lang)),
            "detail": f"{_localize(spot['highlights'], lang)} ({_localize(spot['ticket_note'], lang)})",
            "type": "spot",
        })
        cursor = end_v
        if idx < len(chosen) - 1:
            leg = int(round(18 * alpha))
            timeline.append({
                "time": f"{_hhmm(cursor)} - {_hhmm(cursor + timedelta(minutes=leg))}",
                "title": c["r_hop_t"].format(name=_localize(chosen[idx + 1]["name"], lang)),
                "detail": c["r_hop_d"].format(m=leg),
                "type": "transit",
            })
            cursor = cursor + timedelta(minutes=leg)

    must_ret_dt = next_dt - timedelta(minutes=effective_buffer + t_sec + return_trv)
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
        "detail": c["r_end_d"].format(s=t_sec, b=effective_buffer),
        "type": "terminal",
    })

    return {
        "mode": "OUTSIDE_MICRO_TOUR",
        "allowed_ring": max(s["ring"] for s in enriched_spots),
        "pace": pace_norm,
        "filtered_closed_count": filtered_closed_count,
        "lock_reasons": [],
        "budget": {
            "total_minutes": total_minutes,
            "immigration_minutes": t_imm,
            "security_return_minutes": t_sec,
            "safety_buffer_minutes": effective_buffer,
            "roundtrip_travel_minutes": total_rt,
            "experience_minutes": total_visit,
            "alpha_traffic": alpha,
            "arrival_time": _hhmm(arr_dt),
            "next_flight_time": _hhmm(next_dt),
            "must_return_depart_time": _hhmm(must_ret_dt),
            "estimated_transport_vnd": est_transport,
            "estimated_venues_vnd": est_venues,
            "estimated_total_vnd": est_total,
        },
        "selected_destinations": enriched_spots,
        "timeline": timeline,
    }
