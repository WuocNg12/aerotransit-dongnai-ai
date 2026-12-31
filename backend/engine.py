# -*- coding: utf-8 -*-
"""
Bộ lập lịch trình quá cảnh an toàn Safe-Return (Đội AEROTRANSIT, DNTU).
Lọc địa điểm theo đúng chủ đề, đối chiếu khung giờ mở cửa thực tế GMT+7 và hỗ trợ nghỉ đêm đón sáng.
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
    "food",
    "streetfood",
    "water",
    "spiritual",
    "cafe",
    "souvenir",
)
ICONIC_HERITAGE_IDS = ("tran-bien-temple", "chua-ong", "bien-hoa-pottery")
DAYTIME_TAGS = {"eco", "orchard", "culture", "craft", "spiritual", "water", "cafe"}
NIGHT_OK_TAGS = {"food", "streetfood", "souvenir"}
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


def _is_late_sleep_hour(dt: datetime) -> bool:
    m = dt.hour * 60 + dt.minute
    return 60 <= m < 300  # 01:00 - 05:00


def _is_spot_open(spot: Dict[str, Any], visit_start_dt: datetime, visit_end_dt: datetime) -> bool:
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
            "day_rest_t": "Thư giãn tại Nhà ga T1 chờ giờ mở cửa",
            "day_rest_d": "Thư giãn tại sảnh chờ khoảng {w}, sau đó xuất phát lúc {t} để đón đúng giờ mở cửa các điểm bạn chọn.",
            "day_wait_note": "Thư giãn chờ tại Nhà ga T1 ({w}) và xuất phát lúc {t} để đón giờ mở cửa điểm đến.",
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
            "reason_closed": "Các điểm thuộc chủ đề bạn chọn đã đóng cửa trong khung giờ này.",
            "closed_head": "Các điểm bạn chọn đã đóng cửa trong khung giờ này",
            "closed_sub": "Từ {arr} đến chuyến bay {next}, các điểm thuộc chủ đề bạn chọn chưa mở cửa nên hệ thống giữ chế độ nghỉ an toàn tại Nhà ga T1 (không gợi ý sai chủ đề). Bạn có thể chọn nối chuyến 12h - 18h+ để nghỉ đêm đón sáng, hoặc bấm xem thử khung giờ {p} bên dưới.",
            "overnight_note": "Tự động bố trí nghỉ đêm tại Nhà ga T1 ({w}) và xuất phát lúc {t} để đón giờ mở cửa buổi sáng.",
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
            "day_rest_t": "Relax at Terminal 1 until venues open",
            "day_rest_d": "Relax inside the terminal for {w}, then depart at {t} to match venue opening hours.",
            "day_wait_note": "Relax at Terminal 1 ({w}) and depart at {t} to match venue opening hours.",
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
            "reason_closed": "Your selected venues are closed during this window.",
            "closed_head": "Your selected venues are closed during this window",
            "closed_sub": "Between {arr} and your {next} flight, venues matching your selected theme are closed, so the app keeps you safely in Terminal 1 without substituting off-topic stops. Choose a 12h - 18h+ layover for an overnight-to-morning trip, or preview {p} below.",
            "overnight_note": "Scheduled overnight rest at Terminal 1 ({w}) with a {t} departure to catch morning opening hours.",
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
            "day_rest_t": "T1 터미널에서 개장 시간까지 여유롭게 대기",
            "day_rest_d": "터미널에서 {w} 쉬었다가 {t}에 출발하면 개장 시간에 딱 맞습니다.",
            "day_wait_note": "T1 터미널에서 {w} 대기 후 {t}에 출발하도록 구성했습니다.",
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
            "reason_closed": "선택하신 테마 명소가 현재 시간대에 마감되었습니다.",
            "closed_head": "선택하신 테마 명소가 현재 시간대에 마감되었습니다",
            "closed_sub": "{arr}부터 {next} 출발 사이에는 선택하신 테마의 명소가 운영하지 않아 다른 주제를 추천하지 않고 T1 휴식을 유지합니다. 12h - 18h+ 장기 환승을 선택하거나 아래 {p} 미리보기를 눌러보세요.",
            "overnight_note": "T1 터미널 야간 휴식({w}) 후 개장 시간에 맞춰 {t}에 출발하도록 구성했습니다.",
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
            "day_rest_t": "T1ターミナルで開館時刻まで待機",
            "day_rest_d": "ターミナル内で{w}ほどゆっくり過ごし、{t}に出発して開館時刻に合わせます。",
            "day_wait_note": "T1ターミナルで{w}待機後、開館に合わせて{t}に出発する行程です。",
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
            "reason_closed": "選択されたスポットはこの時間帯は営業時間外です。",
            "closed_head": "選択されたスポットはこの時間帯は営業時間外です",
            "closed_sub": "{arr}から{next}の出発まではご希望のテーマの施設が開館していないため、無関係な場所をおすすめせずT1待機をご案内します。12h - 18h+の滞在にするか、下の{p}プレビューをお試しください。",
            "overnight_note": "T1ラウンジでの休憩({w})後、開館時刻に合わせて{t}に出発する行程です。",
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
    # Đã lọc theo chủ đề ở bước chọn ứng viên
    score = 100.0 + (len(matched_tags) - 1) * 30.0

    if ("culture" in selected_interests or "craft" in selected_interests) and spot["id"] in ICONIC_HERITAGE_IDS:
        score += 18.0

    if pace == "relaxed":
        if spot.get("family_friendly"):
            score += 14.0
        if tags == ["water"]:
            score -= 10.0
        score -= spot["distance_km"] * 0.22
    elif pace == "active":
        if spot["ring"] == max_ring:
            score += 10.0

    wants_food_or_cafe = any(t in selected_interests for t in ("food", "streetfood", "cafe"))
    hour = visit_start_dt.hour + visit_start_dt.minute / 60.0
    if wants_food_or_cafe:
        if any(t in tags for t in ("food", "streetfood")) and ((11.0 <= hour <= 13.75) or (17.0 <= hour <= 22.5)):
            score += 14.0
        if "cafe" in tags and (13.5 <= hour <= 16.5):
            score += 12.0

    if already_chosen:
        covered_selected = set()
        first_tags = set()
        for prev in already_chosen:
            ptags = prev.get("tags") or []
            first_tags.update(ptags)
            for t in ptags:
                if t in selected_interests:
                    covered_selected.add(t)

        new_selected_hits = sum(1 for t in matched_tags if t not in covered_selected)
        if new_selected_hits > 0:
            score += 28.0 * new_selected_hits

        non_selected_overlap = sum(1 for t in tags if t in first_tags and t not in selected_interests)
        score -= non_selected_overlap * 6.0

        if spot.get("image") in {x.get("image") for x in already_chosen}:
            score -= 10.0

    return score


def _order_trial_stops(trial: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    if len(trial) <= 1:
        return list(trial)
    ring1_food = [s for s in trial if s["ring"] == 1 and any(t in s["tags"] for t in ("food", "streetfood"))]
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
    selected_interests: List[str],
) -> Optional[Tuple[List[Tuple[Dict[str, Any], datetime, datetime]], datetime, int]]:
    cursor = depart_dt
    schedule: List[Tuple[Dict[str, Any], datetime, datetime]] = []
    allows_night_rest = any(t in NIGHT_OK_TAGS for t in selected_interests)

    for idx, spot in enumerate(ordered):
        leg = int(round((spot["travel_minutes_oneway"] if idx == 0 else 18) * alpha))
        arrive_spot = cursor + timedelta(minutes=leg)

        wait_m = _minutes_until_open(spot, arrive_spot)
        if wait_m is None:
            return None
        v_start = arrive_spot + timedelta(minutes=wait_m)
        v_end = v_start + timedelta(minutes=spot["visit_duration_minutes"])

        if _is_deep_night_minute(v_start):
            if not allows_night_rest:
                return None
            if spot.get("is_24h") and _is_late_sleep_hour(v_start):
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
    safe_reason_code: str = "SHORT_OR_VISA",
    preview_clock: str = "08:00",
    suggest_daytime_preview: bool = False,
    closed_safe_headline: str = "",
    closed_safe_subtext: str = "",
) -> Dict[str, Any]:
    return {
        "mode": "IN_TERMINAL_SAFE",
        "allowed_ring": 0,
        "pace": pace,
        "safe_reason_code": safe_reason_code,
        "preview_clock": preview_clock,
        "closed_safe_headline": closed_safe_headline,
        "closed_safe_subtext": closed_safe_subtext,
        "filtered_closed_count": filtered_closed_count,
        "matched_interest_count": 0,
        "overnight_shifted": False,
        "overnight_note": "",
        "overnight_wait_minutes": 0,
        "depart_terminal_time": None,
        "airport_coords": load_catalog().get("meta", {}).get("airport_coords", {"lat": 10.7732, "lng": 107.0395}),
        "suggest_daytime_preview": suggest_daytime_preview,
        "daytime_hint": closed_safe_subtext if suggest_daytime_preview else "",
        "lock_reasons": lock_reasons,
        "budget": {
            "total_minutes": total_minutes,
            "immigration_minutes": t_imm,
            "security_return_minutes": t_sec,
            "safety_buffer_minutes": buffer_minutes,
            "overnight_wait_minutes": 0,
            "roundtrip_travel_minutes": 0,
            "experience_minutes": max(0, total_minutes - t_sec),
            "alpha_traffic": alpha,
            "arrival_time": _hhmm(arr_dt),
            "next_flight_time": _hhmm(next_dt),
            "leave_last_spot_time": _hhmm(next_dt - timedelta(minutes=t_sec)),
            "arrive_airport_time": _hhmm(next_dt - timedelta(minutes=t_sec)),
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
    chosen: List[Dict[str, Any]] = []
    best_sim = None
    total_spot_score = 0.0
    closed_count = 0

    for _step in range(max_stops):
        best_spot = None
        best_sc = -9999.0
        best_trial_sim = None

        for spot in in_range:
            # Lọc đúng theo chủ đề người dùng đã chọn
            if not any(t in (spot.get("tags") or []) for t in selected_interests):
                continue
            if any(x["id"] == spot["id"] for x in chosen):
                continue

            trial = _order_trial_stops(chosen + [spot])
            max_oneway = max(s["travel_minutes_oneway"] for s in trial)
            intra = (len(trial) - 1) * 18
            rt = int(round((2 * max_oneway + intra) * alpha))
            visit_sum = sum(s["visit_duration_minutes"] for s in trial)
            if rt + visit_sum > net_before_travel:
                continue

            sim = _simulate_sequence(trial, depart_dt, latest_back_dt, alpha, selected_interests)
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

    matched_count = len(chosen)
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
    excluded_ids: Optional[List[str]] = None,
    keep_only_ids: Optional[List[str]] = None,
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
            safe_reason_code="SHORT_OR_VISA",
            preview_clock="08:00",
            suggest_daytime_preview=False,
        )

    max_ring = 1 if layover_hours < 6.0 else (2 if layover_hours <= 10.5 else 3)
    if pace_norm == "relaxed":
        max_stops = 1 if layover_hours < 7.0 else (2 if layover_hours < 11.5 else (3 if layover_hours < 16.0 else 3))
    elif pace_norm == "active":
        max_stops = 1 if layover_hours < 5.5 else (2 if layover_hours < 8.5 else (3 if layover_hours < 11.5 else (4 if layover_hours < 16.0 else 5)))
    else:
        max_stops = 1 if layover_hours < 6.0 else (2 if layover_hours < 10.5 else (3 if layover_hours < 15.5 else 4))

    excluded_set = set(excluded_ids or [])
    keep_list = [x for x in (keep_only_ids or []) if x]

    if keep_list:
        by_id = {d["id"]: d for d in destinations}
        explicit_spots = [by_id[sid] for sid in keep_list if sid in by_id]
        if not explicit_spots:
            return _safe_terminal_response(
                arr_dt, next_dt, total_minutes, t_imm, t_sec, effective_buffer, alpha,
                [c["reason_closed"]], 0, pace_norm, c,
                safe_reason_code="EMPTY_CUSTOM", preview_clock="08:00", suggest_daytime_preview=False,
            )
        ordered_explicit = _order_trial_stops(explicit_spots)
        candidate_departs: List[datetime] = [earliest_exit]
        step_dt = earliest_exit + timedelta(minutes=60)
        while step_dt + timedelta(minutes=60) <= latest_back_dt:
            candidate_departs.append(step_dt)
            step_dt += timedelta(minutes=30)

        best_pack = None
        best_wait = 10**9
        for dep_dt in candidate_departs:
            sim = _simulate_sequence(ordered_explicit, dep_dt, latest_back_dt, alpha, selected_interests + list(NIGHT_OK_TAGS))
            if sim is not None:
                wm = int((dep_dt - earliest_exit).total_seconds() // 60)
                if wm < best_wait:
                    best_wait = wm
                    best_pack = (dep_dt, sim, len(ordered_explicit), wm)
                    if wm == 0:
                        break
        if best_pack is None:
            # Nếu vẫn còn ít nhất 1 điểm hợp lệ do khách chủ động giữ, hiển thị khung sớm nhất tại giờ mở cửa của điểm đầu
            dep_fallback = earliest_exit
            cursor = dep_fallback
            sched = []
            for idx, sp in enumerate(ordered_explicit):
                leg = int(round((sp["travel_minutes_oneway"] if idx == 0 else 18) * alpha))
                vs = cursor + timedelta(minutes=leg)
                ve = vs + timedelta(minutes=sp["visit_duration_minutes"])
                sched.append((sp, vs, ve))
                cursor = ve
            ret_trv = int(round(ordered_explicit[-1]["travel_minutes_oneway"] * alpha))
            best_pack = (dep_fallback, (sched, cursor + timedelta(minutes=ret_trv), ret_trv), len(ordered_explicit), 0)
        first_window_closed_count = 0
    else:
        in_range = [d for d in destinations if d["ring"] <= max_ring and d["id"] not in excluded_set]

        # Thử các mốc xuất phát: đi ngay hoặc lùi mỗi 30 phút để đón giờ mở cửa
        candidate_departs = [earliest_exit]
        step_dt = earliest_exit + timedelta(minutes=60)
        while step_dt + timedelta(minutes=75) <= latest_back_dt:
            candidate_departs.append(step_dt)
            step_dt += timedelta(minutes=30)

        first_pack = None
        first_window_closed_count = 0
        best_pack = None
        best_rank = (-1, -1e9)  # (matched_count, adjusted_score)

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
                if sim is not None:
                    first_pack = (dep_dt, sim, matched_cnt, 0)
            if sim is None:
                continue

            wait_minutes = int((dep_dt - earliest_exit).total_seconds() // 60)
            adj_score = spot_score - 0.05 * wait_minutes
            rank = (matched_cnt, adj_score)

            # Chỉ dời giờ xuất phát khi chờ >= 60p và mở thêm được điểm phù hợp hơn
            if wait_minutes >= 60 and first_pack is not None:
                first_matched = first_pack[2]
                if matched_cnt < first_matched:
                    continue
                if matched_cnt == first_matched and adj_score <= best_rank[1] + 8.0:
                    continue

            if rank > best_rank:
                best_rank = rank
                best_pack = (dep_dt, sim, matched_cnt, wait_minutes)

    if best_pack is None:
        # Xử lý trường hợp chủ đề chỉ mở buổi chiều khi kiểm tra vào sáng sớm
        preview_clock = "15:30" if (selected_interests == ["streetfood"] and arr_dt.hour < 14) else "08:00"
        closed_sub = c["closed_sub"].format(arr=_hhmm(arr_dt), next=_hhmm(next_dt), p=preview_clock)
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
            safe_reason_code="CLOSED_AT_HOUR",
            preview_clock=preview_clock,
            suggest_daytime_preview=True,
            closed_safe_headline=c["closed_head"],
            closed_safe_subtext=closed_sub,
        )

    chosen_depart_dt, (schedule, _final_back_dt, return_trv), matched_count, wait_minutes = best_pack
    chosen_spots = [item[0] for item in schedule]
    overnight_shifted = wait_minutes >= 60
    overnight_wait_min = wait_minutes if overnight_shifted else 0
    is_night_wait = bool(earliest_exit.hour >= 20 or earliest_exit.hour < 6)
    wait_is_overnight = bool(overnight_shifted and is_night_wait)
    w_h, w_m = divmod(overnight_wait_min, 60)
    w_label = f"{w_h}g {w_m}p" if w_h and w_m else (f"{w_h}g" if w_h else f"{w_m}p")
    if overnight_shifted:
        note_key = "overnight_note" if is_night_wait else "day_wait_note"
        overnight_note = c[note_key].format(w=w_label, t=_hhmm(chosen_depart_dt))
    else:
        overnight_note = ""
    display_closed_count = 0 if overnight_shifted else first_window_closed_count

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
        rt_title = c["rest_t"] if is_night_wait else c["day_rest_t"]
        rt_desc = (c["rest_d"].format(t=_hhmm(chosen_depart_dt)) if is_night_wait else c["day_rest_d"].format(w=w_label, t=_hhmm(chosen_depart_dt)))
        timeline.append(
            {
                "time": f"{_hhmm(earliest_exit)} - {_hhmm(chosen_depart_dt)}",
                "title": rt_title,
                "detail": rt_desc,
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
    safety_latest_depart = next_dt - timedelta(minutes=effective_buffer + t_sec + return_trv)
    leave_last_dt = last_end_dt
    actual_arrive_back_dt = last_end_dt + timedelta(minutes=return_trv)
    must_ret_dt = min(last_end_dt, safety_latest_depart) if overnight_shifted else safety_latest_depart
    back_dt = actual_arrive_back_dt

    timeline.append(
        {
            "time": c["r_ret_time"].format(t=_hhmm(leave_last_dt)),
            "title": c["r_ret_t"],
            "detail": c["r_ret_d"].format(t=_hhmm(actual_arrive_back_dt)),
            "type": "alert",
        }
    )
    timeline.append(
        {
            "time": f"{_hhmm(actual_arrive_back_dt)} - {_hhmm(next_dt)}",
            "title": c["r_end_t"],
            "detail": c["r_end_d"].format(s=t_sec, b=effective_buffer),
            "type": "terminal",
        }
    )

    airport_coords = catalog.get("meta", {}).get("airport_coords", {"lat": 10.7732, "lng": 107.0395})
    actual_buffer_rem = max(effective_buffer, int((next_dt - timedelta(minutes=t_sec) - actual_arrive_back_dt).total_seconds() // 60))

    return {
        "mode": "OUTSIDE_MICRO_TOUR",
        "allowed_ring": max(s["ring"] for s in enriched_spots),
        "pace": pace_norm,
        "safe_reason_code": "",
        "preview_clock": "08:00",
        "closed_safe_headline": "",
        "closed_safe_subtext": "",
        "filtered_closed_count": display_closed_count,
        "matched_interest_count": matched_count,
        "overnight_shifted": overnight_shifted,
        "wait_is_overnight": wait_is_overnight,
        "overnight_note": overnight_note,
        "overnight_wait_minutes": overnight_wait_min,
        "depart_terminal_time": _hhmm(chosen_depart_dt),
        "airport_coords": airport_coords,
        "suggest_daytime_preview": False,
        "daytime_hint": "",
        "lock_reasons": [],
        "budget": {
            "total_minutes": total_minutes,
            "immigration_minutes": t_imm,
            "security_return_minutes": t_sec,
            "safety_buffer_minutes": effective_buffer,
            "remaining_slack_minutes": actual_buffer_rem,
            "overnight_wait_minutes": overnight_wait_min,
            "roundtrip_travel_minutes": total_rt,
            "experience_minutes": total_visit,
            "alpha_traffic": alpha,
            "arrival_time": _hhmm(arr_dt),
            "next_flight_time": _hhmm(next_dt),
            "leave_last_spot_time": _hhmm(leave_last_dt),
            "arrive_airport_time": _hhmm(actual_arrive_back_dt),
            "must_return_depart_time": _hhmm(leave_last_dt),
            "estimated_transport_vnd": est_transport,
            "estimated_venues_vnd": est_venues,
            "estimated_total_vnd": est_total,
        },
        "selected_destinations": enriched_spots,
        "timeline": timeline,
    }
