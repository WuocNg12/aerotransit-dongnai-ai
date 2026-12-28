# -*- coding: utf-8 -*-
"""
Thuật toán lõi của dự án AeroTransit DongNai AI (Đội AEROTRANSIT - DNTU).

Chú thích dành cho sinh viên năm 2:
- File này KHÔNG dùng thư viện AI phức tạp. Nó chỉ dùng phép cộng, trừ, nhân, chia và if/else cơ bản!
- Nhiệm vụ 1: Tính chính xác thời gian rảnh an toàn của hành khách (Safe-Return Time-Budget Engine).
- Nhiệm vụ 2: Lọc ra các địa điểm CÓ THẬT trong file dongnai_data.json (Local RAG) phù hợp thời gian & sở thích.
"""

from __future__ import annotations

import json
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Dict, List

DATA_PATH = Path(__file__).resolve().parent.parent / "docs" / "data" / "dongnai_data.json"


def load_catalog() -> Dict[str, Any]:
    """Đọc toàn bộ dữ liệu chuẩn hóa của Đồng Nai từ file JSON."""
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def _format_hhmm(dt: datetime) -> str:
    return dt.strftime("%H:%M")


def _format_duration_vi(minutes: int) -> str:
    hrs = minutes // 60
    mins = minutes % 60
    if hrs <= 0:
        return f"{mins} phút"
    if mins == 0:
        return f"{hrs} giờ"
    return f"{hrs} giờ {mins} phút"


def calculate_time_budget(
    layover_hours: float,
    flight_type: str = "international",
    visa_eligible: bool = True,
    peak_traffic: bool = False,
    arrival_time_str: str = "09:00",
    interests: List[str] | None = None,
    buffer_minutes: int = 60,
) -> Dict[str, Any]:
    """
    Tính ngân sách thời gian an toàn và lập lộ trình Micro-Tour 3 vành đai hoặc khóa về nhà ga.

    Công thức cốt lõi:
        T_khả_dụng = T_quá_cảnh - (T_nhập_cảnh + T_an_ninh_quay_lại + 2 * T_di_chuyển * alpha_giao_thông + 60p dự phòng)
    """
    catalog = load_catalog()
    destinations = catalog["destinations"]
    ocop_products = catalog["ocop_products"]

    # 1. Đổi giờ quá cảnh sang phút
    total_minutes = int(round(max(1.0, min(24.0, float(layover_hours))) * 60))

    # 2. Thời gian thủ tục sân bay theo loại chuyến bay
    if flight_type == "domestic":
        t_immigration = 20       # Nối chuyến nội địa: lấy hành lý / ra sảnh nhanh hơn
        t_security_return = 50   # Soi chiếu an ninh nội địa
    else:
        t_immigration = 45       # Nhập cảnh quốc tế
        t_security_return = 75   # Xuất cảnh & soi chiếu an ninh quốc tế

    # 3. Hệ số kẹt xe trên trục QL51 / Cao tốc kết nối sân bay Long Thành
    alpha_traffic = 1.45 if peak_traffic else 1.15

    # 4. Giờ hạ cánh & giờ cất cánh chuyến kế tiếp
    try:
        arrival_dt = datetime.strptime(arrival_time_str, "%H:%M")
    except ValueError:
        arrival_dt = datetime.strptime("09:00", "%H:%M")
    next_flight_dt = arrival_dt + timedelta(minutes=total_minutes)

    # 5. Quỹ thời gian còn lại sau khi trừ thủ tục sân bay & 60 phút dự phòng cứng
    airport_overhead = t_immigration + t_security_return
    net_window_before_travel = total_minutes - airport_overhead - buffer_minutes

    # 6. Kiểm tra điều kiện khóa an toàn (Safe Mode)
    lock_reasons: List[str] = []
    if not visa_eligible:
        lock_reasons.append("Hành khách chưa có thị thực (Visa) nhập cảnh Việt Nam")
    if layover_hours < 4.5:
        lock_reasons.append("Tổng thời gian quá cảnh dưới 4,5 giờ — không đủ biên độ an toàn rời nhà ga")
    if net_window_before_travel < 130 and not lock_reasons:
        lock_reasons.append("Sau khi trừ thủ tục sân bay và 60 phút dự phòng cứng, quỹ thời gian còn lại quá ngắn")

    # Chuẩn hóa sở thích người dùng
    selected_interests = [s for s in (interests or []) if s in ("eco", "culture", "food")]
    if not selected_interests:
        selected_interests = ["eco", "culture", "food"]

    # TRƯỜNG HỢP A: KHÓA AN TOÀN NỘI KHU NHÀ GA (IN-TERMINAL SAFE MODE)
    if lock_reasons:
        return {
            "mode": "IN_TERMINAL_SAFE",
            "mode_label": "Chế độ An toàn Nội khu (In-Terminal OCOP Express)",
            "lock_reasons": lock_reasons,
            "allowed_ring": 0,
            "budget": {
                "total_minutes": total_minutes,
                "immigration_minutes": t_immigration,
                "security_return_minutes": t_security_return,
                "safety_buffer_minutes": buffer_minutes,
                "roundtrip_travel_minutes": 0,
                "experience_minutes": max(0, total_minutes - t_security_return),
                "net_window_before_travel": max(0, net_window_before_travel),
                "alpha_traffic": alpha_traffic,
                "arrival_time": _format_hhmm(arrival_dt),
                "next_flight_time": _format_hhmm(next_flight_dt),
                "must_return_depart_time": _format_hhmm(next_flight_dt - timedelta(minutes=t_security_return)),
                "summary_text": f"Khóa rời nhà ga để bảo vệ giờ bay {_format_hhmm(next_flight_dt)}. Gợi ý trải nghiệm số & đặt quà OCOP giao trong 15–25 phút.",
            },
            "selected_destinations": [],
            "timeline": [
                {
                    "time": f"{_format_hhmm(arrival_dt)} – {_format_hhmm(arrival_dt + timedelta(minutes=25))}",
                    "title": "Quét mã QR & Kết nối In-Terminal Dong Nai",
                    "detail": "Không cần rời khu cách ly. Truy cập câu chuyện văn hóa Đồng Nai đa ngôn ngữ qua AI Culture Lens.",
                    "badge": "An toàn 100%",
                    "type": "terminal",
                },
                {
                    "time": f"{_format_hhmm(arrival_dt + timedelta(minutes=25))} – {_format_hhmm(arrival_dt + timedelta(minutes=60))}",
                    "title": "Đặt trước đặc sản OCOP giao tận cổng chờ (Gate Delivery)",
                    "detail": "Chọn bưởi Tân Triều, gốm mini Biên Hòa, trái cây sấy chuẩn xách tay (giao trong 15–25 phút).",
                    "badge": "OCOP Express",
                    "type": "ocop",
                },
                {
                    "time": f"{_format_hhmm(next_flight_dt - timedelta(minutes=45))}",
                    "title": "Có mặt tại cửa ra máy bay (Boarding Gate)",
                    "detail": "Hệ thống đảm bảo hành khách thảnh thơi lên chuyến bay kế tiếp mà không có rủi ro trễ chuyến.",
                    "badge": "Chốt giờ bay",
                    "type": "alert",
                },
            ],
            "recommended_ocop": ocop_products[:4],
            "formula_trace": (
                f"T_khả_dụng = {total_minutes}p - ({t_immigration}p nhập cảnh + {t_security_return}p an ninh "
                f"+ {buffer_minutes}p dự phòng cứng) = {max(0, net_window_before_travel)}p"
            ),
        }

    # TRƯỜNG HỢP B: ĐỦ THỜI GIAN AN TOÀN → MỞ KHÓA MICRO-TOUR 3 VÀNH ĐAI
    if layover_hours <= 7.5:
        max_ring = 1
    elif layover_hours <= 14.5:
        max_ring = 2
    else:
        max_ring = 3

    # Lọc các địa điểm trong vành đai cho phép & ưu tiên khớp sở thích
    candidates = [d for d in destinations if d["ring"] <= max_ring]
    preferred = [d for d in candidates if d["category"] in selected_interests]
    pool = preferred if preferred else candidates

    # Sắp xếp ưu tiên các điểm đặc trưng đúng vành đai đang mở + gần hơn nếu ít thời gian
    pool_sorted = sorted(
        pool,
        key=lambda d: (
            0 if d["ring"] == max_ring else 1,
            d["distance_km"] if max_ring == 1 else -d["visit_duration_minutes"],
        ),
    )

    chosen: List[Dict[str, Any]] = []
    max_stops = 1 if max_ring == 1 else (3 if max_ring == 2 else 3)

    # Tham lam đơn giản (Greedy Selection): thêm điểm miễn sao còn đủ thời gian an toàn
    for spot in pool_sorted:
        if len(chosen) >= max_stops:
            break
        trial = chosen + [spot]
        max_oneway = max(s["travel_minutes_oneway"] for s in trial)
        # Tính thêm phụ phí di chuyển ngắn giữa các điểm trong cùng vành đai (~15 phút/điểm tiếp theo)
        intra_transfer = (len(trial) - 1) * 15
        roundtrip_with_traffic = int(round((2 * max_oneway + intra_transfer) * alpha_traffic))
        total_visit = sum(s["visit_duration_minutes"] for s in trial)

        if roundtrip_with_traffic + total_visit <= net_window_before_travel:
            chosen.append(spot)

    # Nếu bộ lọc quá chặt khiến danh sách rỗng, thử chọn 1 điểm gần nhất
    if not chosen:
        nearest = min(destinations, key=lambda d: d["travel_minutes_oneway"])
        rt_min = int(round(2 * nearest["travel_minutes_oneway"] * alpha_traffic))
        if rt_min + nearest["visit_duration_minutes"] <= net_window_before_travel:
            chosen = [nearest]

    # Trường hợp cực đoan (kẹt xe quá cao khiến không còn điểm nào đủ thời gian) -> Tự khóa về Safe Mode
    if not chosen:
        return calculate_time_budget(
            layover_hours=3.5,
            flight_type=flight_type,
            visa_eligible=visa_eligible,
            peak_traffic=peak_traffic,
            arrival_time_str=arrival_time_str,
            interests=interests,
            buffer_minutes=buffer_minutes,
        )

    # Sắp xếp các điểm đã chọn từ gần sân bay đến xa hoặc theo thứ tự hợp lý
    chosen = sorted(chosen, key=lambda d: d["distance_km"])
    max_oneway = max(s["travel_minutes_oneway"] for s in chosen)
    intra_transfer = (len(chosen) - 1) * 15
    outbound_travel = int(round(chosen[0]["travel_minutes_oneway"] * alpha_traffic))
    return_travel = int(round(chosen[-1]["travel_minutes_oneway"] * alpha_traffic))
    total_roundtrip = int(round((2 * max_oneway + intra_transfer) * alpha_traffic))
    total_visit = sum(s["visit_duration_minutes"] for s in chosen)
    experience_free = max(0, net_window_before_travel - total_roundtrip)

    # Dựng Timeline từng khung giờ cụ thể
    cursor = arrival_dt + timedelta(minutes=t_immigration)
    timeline = [
        {
            "time": f"{_format_hhmm(arrival_dt)} – {_format_hhmm(cursor)}",
            "title": "Hạ cánh & Làm thủ tục tại Cảng HKQT Long Thành",
            "detail": f"Dự trù {t_immigration} phút cho thủ tục {'nội địa' if flight_type == 'domestic' else 'nhập cảnh quốc tế'} và gửi hành lý ký gửi.",
            "badge": "Sân bay LTIA",
            "type": "terminal",
        }
    ]

    # Khởi hành đến điểm đầu tiên
    depart_airport_dt = cursor
    cursor = cursor + timedelta(minutes=outbound_travel)
    timeline.append({
        "time": f"{_format_hhmm(depart_airport_dt)} – {_format_hhmm(cursor)}",
        "title": f"Di chuyển đến {chosen[0]['name_vi']}",
        "detail": f"Khoảng cách {chosen[0]['distance_km']} km • Đã nhân hệ số giao thông α = {alpha_traffic} ({'giờ cao điểm' if peak_traffic else 'thông thoáng'}).",
        "badge": f"Vành đai {chosen[0]['ring']}",
        "type": "transit",
    })

    for idx, spot in enumerate(chosen):
        end_visit = cursor + timedelta(minutes=spot["visit_duration_minutes"])
        timeline.append({
            "time": f"{_format_hhmm(cursor)} – {_format_hhmm(end_visit)}",
            "title": f"Tham quan: {spot['name_vi']}",
            "detail": spot["highlights_vi"],
            "badge": f"{spot['distance_km']} km • ~{spot['estimated_cost_vnd']:,}đ".replace(",", "."),
            "type": "spot",
        })
        cursor = end_visit
        if idx < len(chosen) - 1:
            next_spot = chosen[idx + 1]
            leg_min = int(round(15 * alpha_traffic))
            timeline.append({
                "time": f"{_format_hhmm(cursor)} – {_format_hhmm(cursor + timedelta(minutes=leg_min))}",
                "title": f"Di chuyển sang {next_spot['name_vi']}",
                "detail": "Tuyến kết nối ngắn giữa hai điểm cùng cụm du lịch Đồng Nai.",
                "badge": "Trung chuyển",
                "type": "transit",
            })
            cursor = cursor + timedelta(minutes=leg_min)

    # Giờ bắt buộc lên xe quay lại sân bay (tính ngược từ giờ bay kế tiếp để đảm bảo tuyệt đối!)
    must_return_depart_dt = next_flight_dt - timedelta(minutes=buffer_minutes + t_security_return + return_travel)
    arrive_back_dt = must_return_depart_dt + timedelta(minutes=return_travel)

    timeline.append({
        "time": f"{_format_hhmm(must_return_depart_dt)} (BẮT BUỘC)",
        "title": "Lên xe quay lại Cảng HKQT Long Thành",
        "detail": f"Chặng về dự kiến {return_travel} phút (đã tính dự phòng kẹt xe). Có mặt lại sân bay lúc {_format_hhmm(arrive_back_dt)}.",
        "badge": "Safe-Return Alert",
        "type": "alert",
    })
    timeline.append({
        "time": f"{_format_hhmm(arrive_back_dt)} – {_format_hhmm(next_flight_dt)}",
        "title": "An ninh quay lại, nhận quà OCOP & Lên chuyến bay kế tiếp",
        "detail": f"Gồm {t_security_return} phút soi chiếu/làm thủ tục + {buffer_minutes} phút dự phòng cứng an toàn tuyệt đối.",
        "badge": "Zero-Miss-Flight",
        "type": "terminal",
    })

    return {
        "mode": "OUTSIDE_MICRO_TOUR",
        "mode_label": f"Mở khóa Micro-Tour Vành đai {max_ring} ({len(chosen)} điểm đến an toàn)",
        "lock_reasons": [],
        "allowed_ring": max(s["ring"] for s in chosen),
        "max_ring_unlocked": max_ring,
        "budget": {
            "total_minutes": total_minutes,
            "immigration_minutes": t_immigration,
            "security_return_minutes": t_security_return,
            "safety_buffer_minutes": buffer_minutes,
            "roundtrip_travel_minutes": total_roundtrip,
            "experience_minutes": total_visit,
            "slack_minutes": max(0, experience_free - total_visit),
            "net_window_before_travel": net_window_before_travel,
            "alpha_traffic": alpha_traffic,
            "arrival_time": _format_hhmm(arrival_dt),
            "next_flight_time": _format_hhmm(next_flight_dt),
            "must_return_depart_time": _format_hhmm(must_return_depart_dt),
            "summary_text": (
                f"Còn {_format_duration_vi(total_visit)} trải nghiệm thực tế sau khi trừ thủ tục, "
                f"di chuyển (α={alpha_traffic}) và {buffer_minutes} phút dự phòng cứng."
            ),
        },
        "selected_destinations": chosen,
        "timeline": timeline,
        "recommended_ocop": ocop_products[:3],
        "formula_trace": (
            f"T_khả_dụng = {total_minutes}p - ({t_immigration}p + {t_security_return}p "
            f"+ {total_roundtrip}p di chuyển [α={alpha_traffic}] + {buffer_minutes}p dự phòng) "
            f"= {experience_free}p trải nghiệm an toàn"
        ),
    }
