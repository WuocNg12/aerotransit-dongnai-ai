# -*- coding: utf-8 -*-
"""
Safe-Return Time-Budget Engine v5.0 (Team AEROTRANSIT, DNTU).
Tich hop dong ho thoi gian thuc GMT+7, 12 the trai nghiem ro rang,
mo phong nhieu khung gio (tu dong nghi dem o Nha ga T1 va khoi hanh sang som
neu chuyen qua canh dai qua dem), kiem tra gio mo/dong cua thuc te va giu toi thieu 60p du phong.
Khong dung emoji va khong dung em-dash.
"""

from __future__ import annotations

import json
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from zoneinfo import ZoneInfo

DATA_PATH = Path(__file__).resolve().parent.parent / "docs" / "data" / "dongnai_data.json"
VALID_TAGS = (
    "eco",
    "orchard",
    "culture",
    "craft",
    "spiritual",
    "food",
    "streetfood",
    "water",
    "cafe",
    "night",
    "souvenir",
    "family",
)
ICONIC_HERITAGE_IDS = ("tran-bien-temple", "chua-ong", "bien-hoa-pottery")
DAYTIME_TAGS = {"eco", "orchard", "culture", "craft", "spiritual", "water", "cafe"}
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


def _is_deep_night_minute(dt: datetime) -> bool:
    m = dt.hour * 60 + dt.minute
    return 30 <= m < 330  # 00:30 - 05:30


def _is_spot_open(spot: Dict[str, Any], visit_start_dt: datetime, visit_end_dt: datetime) -> bool:
    """Kiem tra diem den co mo cua tron ven trong khung gio thuc te [visit_start, visit_end] hay khong."""
    if spot.get("is_24h"):
        return True
    open_m = _parse_hhmm_minutes(spot.get("open_time", "00:00"))
    close_m = _parse_hhmm_minutes(spot.get("close_time", "23:59"))
    if spot.get("closes_next_day") or close_m <= open_m:
        close_m += 1440

    s_m = visit_start_dt.hour * 60 + visit_start_dt.minute
    dur = max(1, int((visit_end_dt - visit_start_dt).total_seconds() // 60))
    e_m = s_m + dur

    if open_m <= s_m and e_m <= close_m:
        return True
    if open_m <= s_m + 1440 and e_m + 1440 <= close_m:
        return True
    return False


def _minutes_until_open(spot: Dict[str, Any], arrival_dt: datetime) -> Optional[int]:
    """Tra ve 0 neu dang mo cua, so phut cho neu sap mo cua trong vong 20 phut toi, nguoc lai None."""
    if spot.get("is_24h") or _is_spot_open(spot, arrival_dt, arrival_dt + timedelta(minutes=1)):
        return 0
    open_m = _parse_hhmm_minutes(spot.get("open_time", "00:00"))
    s_m = arrival_dt.hour * 60 + arrival_dt.minute
    for delta in (0, 1440):
        diff = (open_m + delta) - s_m
        if 0 < diff <= 20:
            return diff
    return None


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
            "rest_t": "Nghỉ ngơi hồi sức tại Khu nghỉ quá cảnh Nhà ga T1",
            "rest_d": "Chờ tới khung giờ mở cửa buổi sáng rồi khởi hành lúc {t} để tham quan trọn vẹn các điểm bạn chọn.",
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
            "reason_closed": "Theo khung giờ thực tế hiện tại, các điểm tham quan phù hợp đã đóng cửa nên ở lại nhà ga hoặc chọn khung giờ ban ngày sẽ hợp lý hơn.",
            "daytime_hint": "Các điểm theo chủ đề bạn chọn thường mở cửa ban ngày (06:00 - 17:30). Hãy chọn nối chuyến dài 12h - 18h+ để nghỉ đêm đón sáng, hoặc bấm xem thử khung giờ 08:00.",
            "overnight_note": "Lịch trình tự động bố trí nghỉ đêm tại Nhà ga T1 và xuất phát lúc {t} để đón giờ mở cửa các điểm bạn chọn.",
        },
        "en": {
            "in_1_t": "Relax at Terminal 1 lounge and dining hall",
            "in_1_d": "Enjoy coffee, watch the runway, or set a boarding-gate reminder right on this page.",
            "in_2_t": "Reserve OCOP gifts at Terminal 1 Click & Collect Kiosk",
            "in_2_d": "In-terminal stock sealed in STEBs security bags within 5 to 8 minutes. Auto-locks 45 minutes before departure with 100% free cancellation.",
            "in_3_t": "Arrive comfortably at your boarding gate",
            "in_3_d": "Board your onward flight relaxed with zero delay risk.",
            "rest_t": "Rest at Terminal 1 Transit Lounge before morning departure",
            "rest_d": "Wait comfortably overnight until venues open, then depart at {t} to enjoy your selected stops.",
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
            "reason_closed": "Based on the current real clock, matching outdoor attractions are closed, so unwinding inside the terminal or previewing daytime hours works best.",
            "daytime_hint": "Your selected experiences typically open during the day (06:00 - 17:30). Choose a 12h - 18h+ layover for an overnight-to-morning plan, or preview 08:00 below.",
            "overnight_note": "Automatically scheduled overnight rest at Terminal 1 with a {t} departure to catch morning opening hours.",
        },
        "ko": {
            "in_1_t": "T1 라운지 및 식음료 구역에서 편안히 휴식하기",
            "in_1_d": "커피를 즐기거나 탑승구 이동 알림을 설정하고 여유롭게 대기하세요.",
            "in_2_t": "T1 터미널 OCOP 키오스크 사전 예약 및 빠른 수령",
            "in_2_d": "터미널 내 재고를 5~8분 내 STEBs 보안 봉투로 포장해 드립니다. 출발 45분 전 자동 마감, 변경 시 무료 취소.",
            "in_3_t": "여유롭게 탑승구 도착하기",
            "in_3_d": "지연 걱정 없이 편안하게 다음 항공편에 탑승하세요.",
            "rest_t": "T1 환승 라운지에서 휴식 후 아침 출발 대기",
            "rest_d": "명소 개장 시각에 맞춰 {t}에 출발하도록 일정을 자동 조정했습니다.",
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
            "reason_closed": "현재 시각 기준 선택한 야외/문화 명소가 마감되어 터미널 휴식 또는 주간 시간 미리보기를 권장합니다.",
            "daytime_hint": "선택한 테마는 주로 주간(06:00 - 17:30)에 운영합니다. 12시간 이상 장기 환승을 고르거나 오전 08:00 미리보기를 눌러보세요.",
            "overnight_note": "선택하신 명소 개장 시간에 맞춰 T1 터미널 휴식 후 {t}에 출발하도록 자동 구성했습니다.",
        },
        "ja": {
            "in_1_t": "T1ラウンジ・飲食エリアでゆっくり休憩",
            "in_1_d": "コーヒーを楽しんだり、搭乗ゲートへの移動リマインダーを設定できます。",
            "in_2_t": "T1ターミナル OCOPキオスク事前取り置き受取",
            "in_2_d": "ターミナル内在庫を5〜8分でSTEBs保安袋に封入します。出発45分前に自動締切、変更時は無料キャンセル。",
            "in_3_t": "ゆとりを持って搭乗ゲートに到着",
            "in_3_d": "遅延の心配なく安心して次のフライトへご搭乗いただけます。",
            "rest_t": "T1トランジットラウンジで夜間休憩",
            "rest_d": "開館時刻に合わせて{t}に出発し、ご希望のスポットを無理なく巡ります。",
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
            "reason_closed": "現在時刻ではご希望の観光地が閉館しているため、空港内休憩か昼間プレビューがおすすめです。",
            "daytime_hint": "選択されたテーマは主に日中（06:00 - 17:30）営業です。12時間以上の乗り継ぎにするか、下の08:00プレビューをお試しください。",
            "overnight_note": "ご希望の施設開館に合わせてT1で仮眠後、{t}に出発する行程に自動調整しました。",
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
    matched_tags = [t for t in selected_interests if t in tags]

    if matched_tags:
        score = 100.0 + (len(matched_tags) - 1) * 30.0
        # Uu tien 3 diem di san tieu bieu o Bien Hoa khi chon Di tich & Van mieu / Lang nghe Gom su
        if ("culture" in selected_interests or "craft" in selected_interests) and spot["id"] in ICONIC_HERITAGE_IDS:
            score += 18.0
    else:
        score = -35.0

    if pace == "relaxed":
        if "family" in tags:
            score += 16.0
        if tags == ["water"] or ("water" in tags and "family" not in tags):
            score -= 12.0
        score -= spot["distance_km"] * 0.25
    elif pace == "active":
        if spot["ring"] == max_ring:
            score += 10.0
        if "water" in tags or "night" in tags:
            score += 6.0

    # Chi cong diem bua an / ca phe khi nguoi dung quan tam hoac de phan giai hoa diem
    wants_food_or_cafe = any(t in selected_interests for t in ("food", "streetfood", "night", "cafe"))
    hour = visit_start_dt.hour + visit_start_dt.minute / 60.0
    if wants_food_or_cafe:
        if any(t in tags for t in ("food", "streetfood", "night")) and ((11.0 <= hour <= 13.75) or (17.0 <= hour <= 22.5)):
            score += 16.0
        if "cafe" in tags and (13.5 <= hour <= 16.5):
            score += 12.0
    elif matched_tags:
        if any(t in tags for t in ("food", "streetfood")) and ((11.5 <= hour <= 13.25) or (17.5 <= hour <= 21.0)):
            score += 4.0

    if already_chosen:
        covered_selected = set()
        first_tags = set()
        for prev in already_chosen:
            ptags = prev.get("tags") or []
            first_tags.update(ptags)
            for t in ptags:
                if t in selected_interests:
                    covered_selected.add(t)

        # Khuyen khich phu kin nhieu the nguoi dung chon hon
        new_selected_hits = sum(1 for t in matched_tags if t not in covered_selected)
        if new_selected_hits > 0:
            score += 28.0 * new_selected_hits

        # Ghep cap an uong gan san bay chi khi nguoi dung cung chon nhom am thuc
        has_food = any(any(ft in (x.get("tags") or []) for ft in ("food", "streetfood", "night")) for x in already_chosen)
        if wants_food_or_cafe and not has_food and any(ft in tags for ft in ("food", "streetfood", "night")) and spot["ring"] == 1:
            score += 16.0

        # KHONG tru diem trung lap voi cac the nguoi dung da chu dong chon
        non_selected_overlap = sum(1 for t in tags if t in first_tags and t not in selected_interests)
        score -= non_selected_overlap * 6.0

        if spot.get("image") in {x.get("image") for x in already_chosen}:
            score -= 10.0

    return score


def _order_trial_stops(trial: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    if len(trial) <= 1:
        return list(trial)
    ring1_food = [s for s in trial if s["ring"] == 1 and any(t in s["tags"] for t in ("food", "streetfood", "night"))]
    others = [s for s in trial if s not in ring1_food]
    if others and ring1_food:
        others.sort(key=lambda d: (-d["distance_km"], d["id"]))
        return others + ring1_food
    return sorted(trial, key=lambda d: (d["distance_km"], d["id"]))


def _simulate_sequence(
    ordered: List[Dict[str, Any]],
    depart_dt: datetime,
    latest_back_dt: datetime,
    alpha: float,
) -> Optional[Tuple[List[Tuple[Dict[str, Any], datetime, datetime]], datetime, int]]:
    """Mo phong chinh xac tung moc gio cho danh sach diem da sap xep."""
    cursor = depart_dt
    schedule: List[Tuple[Dict[str, Any], datetime, datetime]] = []

    for idx, spot in enumerate(ordered):
        leg = int(round((spot["travel_minutes_oneway"] if idx == 0 else 18) * alpha))
        arrive_spot = cursor + timedelta(minutes=leg)

        wait_m = _minutes_until_open(spot, arrive_spot)
        if wait_m is None:
            return None
        v_start = arrive_spot + timedelta(minutes=wait_m)
        v_end = v_start + timedelta(minutes=spot["visit_duration_minutes"])

        if "night" not in (spot.get("tags") or []) and _is_deep_night_minute(v_start):
            return None
        if not _is_spot_open(spot, v_start, v_end):
            return None

        schedule.append((spot, v_start, v_end))
        cursor = v_end

    return_trv = int(round(ordered[-1]["travel_minutes_oneway"] * alpha))
    final_back_dt = cursor + timedelta(minutes=return_trv)
    if final_back_dt > latest_back_dt:
        return None
    return schedule, final_back_dt, return_trv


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
    suggest_daytime_preview: bool = False,
    daytime_hint: str = "",
) -> Dict[str, Any]:
    return {
        "mode": "IN_TERMINAL_SAFE",
        "allowed_ring": 0,
        "pace": pace,
        "filtered_closed_count": filtered_closed_count,
        "overnight_shifted": False,
        "depart_terminal_time": None,
        "suggest_daytime_preview": suggest_daytime_preview,
        "daytime_hint": daytime_hint,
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


def _pick_best_for_window(
    in_range: List[Dict[str, Any]],
    depart_dt: datetime,
    latest_back_dt: datetime,
    max_stops: int,
    alpha: float,
    selected_interests: List[str],
    pace_norm: str,
    max_ring: int,
    net_before_travel: int,
) -> Tuple[Optional[Tuple[List[Tuple[Dict[str, Any], datetime, datetime]], datetime, int]], float, int, int]:
    """Chon chuoi diem toi uu cho 1 moc gio xuat phat depart_dt."""
    chosen: List[Dict[str, Any]] = []
    best_sim = None
    total_spot_score = 0.0
    closed_count = 0

    for _step in range(max_stops):
        best_spot = None
        best_sc = -9999.0
        best_trial_sim = None

        for spot in in_range:
            if any(x["id"] == spot["id"] for x in chosen):
                continue
            trial = _order_trial_stops(chosen + [spot])
            max_oneway = max(s["travel_minutes_oneway"] for s in trial)
            intra = (len(trial) - 1) * 18
            rt = int(round((2 * max_oneway + intra) * alpha))
            visit_sum = sum(s["visit_duration_minutes"] for s in trial)
            if rt + visit_sum > net_before_travel:
                continue

            sim = _simulate_sequence(trial, depart_dt, latest_back_dt, alpha)
            if sim is None:
                if not chosen:
                    closed_count += 1
                continue

            schedule_map = {s["id"]: vs for s, vs, _ in sim[0]}
            v_start = schedule_map[spot["id"]]
            sc = _score_spot(spot, selected_interests, pace_norm, v_start, max_ring, chosen)
            if sc > best_sc:
                best_sc = sc
                best_spot = spot
                best_trial_sim = sim

        if not best_spot or best_trial_sim is None:
            break
        chosen.append(best_spot)
        best_sim = best_trial_sim
        total_spot_score += best_sc

    if not chosen or best_sim is None:
        return None, -9999.0, closed_count, 0

    matched_count = sum(1 for s in chosen if any(t in (s.get("tags") or []) for t in selected_interests))
    return best_sim, total_spot_score, closed_count, matched_count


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
    earliest_exit = arr_dt + timedelta(minutes=t_imm)
    latest_back_dt = next_dt - timedelta(minutes=t_sec + effective_buffer)
    net_before_travel = total_minutes - (t_imm + t_sec) - effective_buffer

    lock_reasons: List[str] = []
    if not visa_eligible:
        lock_reasons.append(c["reason_visa"])
    if layover_hours < 4.5:
        lock_reasons.append(c["reason_short"])
    if net_before_travel < 110 and not lock_reasons:
        lock_reasons.append(c["reason_tight"])

    selected_interests = [s for s in (interests or []) if s in VALID_TAGS] or ["eco", "food", "culture"]
    wants_daytime = any(t in DAYTIME_TAGS for t in selected_interests)

    if lock_reasons:
        return _safe_terminal_response(
            arr_dt,
            next_dt,
            total_minutes,
            t_imm,
            t_sec,
            effective_buffer,
            alpha,
            lock_reasons,
            0,
            pace_norm,
            c,
            suggest_daytime_preview=bool(wants_daytime and layover_hours < 4.5),
            daytime_hint=c["daytime_hint"] if (wants_daytime and layover_hours < 4.5) else "",
        )

    max_ring = 1 if layover_hours < 6.0 else (2 if layover_hours <= 10.5 else 3)
    if pace_norm == "relaxed":
        max_stops = 1 if layover_hours < 7.0 else (2 if layover_hours < 11.5 else 3)
    elif pace_norm == "active":
        max_stops = 1 if layover_hours < 5.5 else (2 if layover_hours < 8.5 else 3)
    else:
        max_stops = 1 if layover_hours < 6.0 else (2 if layover_hours < 11.0 else 3)

    in_range = [d for d in destinations if d["ring"] <= max_ring]

    # Tao danh sach khung gio xuat phat: ngay lap tuc + moi 30 phut (cho phep tu dong nghi dem den sang)
    candidate_departs: List[datetime] = [earliest_exit]
    step_dt = earliest_exit + timedelta(minutes=30)
    while step_dt + timedelta(minutes=75) <= latest_back_dt:
        candidate_departs.append(step_dt)
        step_dt += timedelta(minutes=30)

    best_window_score = -1e9
    best_pack = None
    first_window_closed_count = 0

    for idx_w, dep_dt in enumerate(candidate_departs):
        sim, spot_score, closed_cnt, matched_cnt = _pick_best_for_window(
            in_range,
            dep_dt,
            latest_back_dt,
            max_stops,
            alpha,
            selected_interests,
            pace_norm,
            max_ring,
            net_before_travel,
        )
        if idx_w == 0:
            first_window_closed_count = closed_cnt
        if sim is None:
            continue

        wait_minutes = int((dep_dt - earliest_exit).total_seconds() // 60)
        window_score = spot_score + 120.0 * matched_cnt - 0.06 * wait_minutes
        if window_score > best_window_score:
            best_window_score = window_score
            best_pack = (dep_dt, sim, matched_cnt, wait_minutes)

    if best_pack is None:
        return _safe_terminal_response(
            arr_dt,
            next_dt,
            total_minutes,
            t_imm,
            t_sec,
            effective_buffer,
            alpha,
            [c["reason_closed"]],
            first_window_closed_count,
            pace_norm,
            c,
            suggest_daytime_preview=wants_daytime,
            daytime_hint=c["daytime_hint"] if wants_daytime else "",
        )

    chosen_depart_dt, (schedule, _final_back_dt, return_trv), matched_count, wait_minutes = best_pack
    chosen_spots = [item[0] for item in schedule]
    overnight_shifted = wait_minutes >= 30
    suggest_daytime_preview = matched_count == 0 and wants_daytime
    daytime_hint = c["daytime_hint"] if suggest_daytime_preview else ""
    overnight_note = c["overnight_note"].format(t=_hhmm(chosen_depart_dt)) if overnight_shifted else ""

    max_oneway = max(s["travel_minutes_oneway"] for s in chosen_spots)
    max_dist_km = max(s["distance_km"] for s in chosen_spots)
    intra = (len(chosen_spots) - 1) * 18
    outbound = int(round(chosen_spots[0]["travel_minutes_oneway"] * alpha))
    total_rt = int(round((2 * max_oneway + intra) * alpha))
    total_visit = sum(s["visit_duration_minutes"] for s in chosen_spots)

    est_transport = int(round(max_dist_km * 2 * 14000, -4))
    est_venues = sum(int(s.get("estimated_cost_vnd", 0)) for s in chosen_spots)
    est_total = est_transport + est_venues

    ft_label = c["ft_dom"] if flight_type == "domestic" else c["ft_int"]
    timeline: List[Dict[str, str]] = [
        {
            "time": f"{_hhmm(arr_dt)} - {_hhmm(earliest_exit)}",
            "title": c["r_imm_t"],
            "detail": c["r_imm_d"].format(m=t_imm, ft=ft_label),
            "type": "terminal",
        }
    ]
    if overnight_shifted:
        timeline.append(
            {
                "time": f"{_hhmm(earliest_exit)} - {_hhmm(chosen_depart_dt)}",
                "title": c["rest_t"],
                "detail": c["rest_d"].format(t=_hhmm(chosen_depart_dt)),
                "type": "terminal",
            }
        )

    timeline.append(
        {
            "time": f"{_hhmm(chosen_depart_dt)} - {_hhmm(chosen_depart_dt + timedelta(minutes=outbound))}",
            "title": c["r_go_t"].format(name=_localize(chosen_spots[0]["name"], lang)),
            "detail": c["r_go_d"].format(km=chosen_spots[0]["distance_km"], m=outbound),
            "type": "transit",
        }
    )

    enriched_spots: List[Dict[str, Any]] = []
    for idx, (spot, v_start, v_end) in enumerate(schedule):
        spot_copy = dict(spot)
        spot_copy["visit_window"] = f"{_hhmm(v_start)} - {_hhmm(v_end)}"
        spot_copy["hours_label"] = _format_hours_label(spot, lang)
        enriched_spots.append(spot_copy)

        timeline.append(
            {
                "time": f"{_hhmm(v_start)} - {_hhmm(v_end)}",
                "title": c["r_visit_t"].format(name=_localize(spot["name"], lang)),
                "detail": f"{_localize(spot['highlights'], lang)} ({_localize(spot['ticket_note'], lang)})",
                "type": "spot",
            }
        )
        if idx < len(schedule) - 1:
            next_spot = schedule[idx + 1][0]
            leg = int(round(18 * alpha))
            timeline.append(
                {
                    "time": f"{_hhmm(v_end)} - {_hhmm(v_end + timedelta(minutes=leg))}",
                    "title": c["r_hop_t"].format(name=_localize(next_spot["name"], lang)),
                    "detail": c["r_hop_d"].format(m=leg),
                    "type": "transit",
                }
            )

    last_end_dt = schedule[-1][2]
    must_ret_dt = last_end_dt if overnight_shifted else (next_dt - timedelta(minutes=effective_buffer + t_sec + return_trv))
    # Dam bao khong bao gio tre hon moc an toan
    safety_latest_depart = next_dt - timedelta(minutes=effective_buffer + t_sec + return_trv)
    if must_ret_dt > safety_latest_depart:
        must_ret_dt = safety_latest_depart
    back_dt = must_ret_dt + timedelta(minutes=return_trv)

    timeline.append(
        {
            "time": c["r_ret_time"].format(t=_hhmm(must_ret_dt)),
            "title": c["r_ret_t"],
            "detail": c["r_ret_d"].format(t=_hhmm(back_dt)),
            "type": "alert",
        }
    )
    timeline.append(
        {
            "time": f"{_hhmm(back_dt)} - {_hhmm(next_dt)}",
            "title": c["r_end_t"],
            "detail": c["r_end_d"].format(s=t_sec, b=effective_buffer),
            "type": "terminal",
        }
    )

    return {
        "mode": "OUTSIDE_MICRO_TOUR",
        "allowed_ring": max(s["ring"] for s in enriched_spots),
        "pace": pace_norm,
        "filtered_closed_count": first_window_closed_count,
        "matched_interest_count": matched_count,
        "overnight_shifted": overnight_shifted,
        "overnight_note": overnight_note,
        "depart_terminal_time": _hhmm(chosen_depart_dt),
        "suggest_daytime_preview": suggest_daytime_preview,
        "daytime_hint": daytime_hint,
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
