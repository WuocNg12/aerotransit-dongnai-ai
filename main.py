# -*- coding: utf-8 -*-
"""
Máy chủ Web API FastAPI cho AeroTransit DongNai AI.
Đội thi: AEROTRANSIT - Trường Đại học Công nghệ Đồng Nai (DNTU).

Lưu ý: Toàn bộ giao diện web đặt trong thư mục docs/ để có thể vừa chạy local
qua FastAPI, vừa triển khai miễn phí trực tiếp lên GitHub Pages!
"""

from __future__ import annotations

import random
import string
from pathlib import Path
from typing import List, Optional

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from backend.engine import calculate_time_budget, load_catalog
from backend.gemini_service import analyze_culture_image, generate_ai_storytelling

BASE_DIR = Path(__file__).resolve().parent
DOCS_DIR = BASE_DIR / "docs"

app = FastAPI(
    title="AeroTransit DongNai AI",
    description="Trợ lý AI Thiết kế Hành trình Quá cảnh Thông minh & Kết nối Văn hóa – OCOP Đô thị Sân bay Long Thành",
    version="2.0.0",
)


# --------- Khai báo cấu trúc dữ liệu đầu vào (Pydantic) ---------

class PlanRequest(BaseModel):
    layover_hours: float = Field(default=7.0, ge=1.0, le=24.0)
    flight_type: str = Field(default="international")
    visa_eligible: bool = Field(default=True)
    peak_traffic: bool = Field(default=False)
    arrival_time: str = Field(default="09:00")
    interests: List[str] = Field(default_factory=lambda: ["eco", "culture", "food"])
    language: str = Field(default="vi")
    api_key: Optional[str] = Field(default=None)


class VisionRequest(BaseModel):
    sample_id: Optional[str] = Field(default=None)
    image_base64: Optional[str] = Field(default=None)
    mime_type: str = Field(default="image/jpeg")
    language: str = Field(default="vi")
    api_key: Optional[str] = Field(default=None)


class OcopOrderItem(BaseModel):
    product_id: str
    quantity: int = Field(default=1, ge=1, le=20)


class OcopOrderRequest(BaseModel):
    gate: str = Field(default="A08")
    passenger_name: str = Field(default="Transit Guest")
    flight_code: str = Field(default="VN128")
    items: List[OcopOrderItem]


# --------- Các đường dẫn API ---------

@app.get("/api/catalog")
async def get_catalog():
    """Lấy toàn bộ dữ liệu chuẩn hóa Đồng Nai (12 điểm đến, 6 sản phẩm OCOP, 4 mẫu Vision)."""
    return load_catalog()


@app.post("/api/plan")
async def create_itinerary_plan(req: PlanRequest):
    """Tính ngân sách thời gian an toàn, lập lộ trình Micro-Tour và sinh lời dẫn AI."""
    plan = calculate_time_budget(
        layover_hours=req.layover_hours,
        flight_type=req.flight_type,
        visa_eligible=req.visa_eligible,
        peak_traffic=req.peak_traffic,
        arrival_time_str=req.arrival_time,
        interests=req.interests,
        buffer_minutes=60,
    )
    ai_note = await generate_ai_storytelling(plan=plan, language=req.language, api_key=req.api_key)
    plan["ai_story"] = ai_note["text"]
    plan["ai_engine"] = ai_note["engine"]
    return plan


@app.post("/api/vision")
async def analyze_vision(req: VisionRequest):
    """Nhận diện ẩm thực / gốm mỹ nghệ Đồng Nai và cảnh báo thành phần dị ứng."""
    return await analyze_culture_image(
        sample_id=req.sample_id,
        image_base64=req.image_base64,
        mime_type=req.mime_type,
        language=req.language,
        api_key=req.api_key,
    )


@app.post("/api/ocop-order")
async def create_ocop_order(req: OcopOrderRequest):
    """Mô phỏng đặt nhanh đặc sản OCOP giao tận cổng chờ nhà ga (In-Terminal OCOP Express)."""
    catalog = load_catalog()
    product_map = {p["id"]: p for p in catalog["ocop_products"]}

    order_lines = []
    total_vnd = 0
    max_delivery = 15

    for item in req.items:
        p = product_map.get(item.product_id)
        if not p:
            continue
        subtotal = p["price_vnd"] * item.quantity
        total_vnd += subtotal
        max_delivery = max(max_delivery, p["delivery_minutes"])
        order_lines.append({
            "name": p["name"],
            "quantity": item.quantity,
            "subtotal_vnd": subtotal,
        })

    suffix = "".join(random.choices(string.digits, k=4))
    return {
        "order_code": f"LTIA-OCOP-{suffix}",
        "status": "CONFIRMED_DEMO",
        "gate": req.gate,
        "flight_code": req.flight_code,
        "passenger_name": req.passenger_name,
        "estimated_delivery_minutes": max_delivery,
        "total_vnd": total_vnd,
        "total_usd": round(total_vnd / 25000.0, 2),
        "items": order_lines,
        "message": f"Đơn mô phỏng đã được xác nhận! Quà OCOP sẽ giao tại Cổng {req.gate} trong khoảng {max_delivery} phút.",
    }


@app.get("/api/analytics")
async def get_local_analytics():
    """Dữ liệu mô phỏng cho Dashboard quản lý địa phương & đơn vị OCOP Đồng Nai."""
    return {
        "note": "Số liệu mô phỏng minh họa kiến trúc Dashboard phục vụ Đô thị sân bay Long Thành",
        "kpis": [
            {"label": "Lượt quét QR dự kiến / tháng", "value": "18.400", "delta": "+24%"},
            {"label": "Tỷ lệ mở khóa Micro-Tour an toàn", "value": "46%", "delta": "+8%"},
            {"label": "Đơn OCOP giao tại nhà ga", "value": "2.950", "delta": "+31%"},
            {"label": "Tỷ lệ trễ chuyến bay ghi nhận", "value": "0%", "delta": "Safe-Return"},
        ],
        "demand_by_window": [
            {"slot": "06:00–10:00", "transit_guests": 420, "ocop_orders": 95},
            {"slot": "10:00–14:00", "transit_guests": 680, "ocop_orders": 170},
            {"slot": "14:00–18:00", "transit_guests": 540, "ocop_orders": 135},
            {"slot": "18:00–22:00", "transit_guests": 760, "ocop_orders": 210},
        ],
        "top_markets": [
            {"market": "Nội địa & Việt kiều", "share": 34},
            {"market": "Hàn Quốc", "share": 24},
            {"market": "ASEAN (Thái, Sing, Mã)", "share": 18},
            {"market": "Nhật Bản", "share": 14},
            {"market": "Châu Âu & Úc", "share": 10},
        ],
        "top_destinations": [
            {"name": "KDL sinh thái Sơn Tiên (Vành đai 1)", "interest_pct": 31},
            {"name": "Làng bưởi Tân Triều (Vành đai 2)", "interest_pct": 24},
            {"name": "Văn miếu Trấn Biên & Gốm Biên Hòa", "interest_pct": 21},
            {"name": "Thác Giang Điền (Trảng Bom)", "interest_pct": 14},
            {"name": "Hồ Trị An (Vành đai 3)", "interest_pct": 10},
        ],
        "ring_split": [
            {"label": "Nội khu nhà ga (OCOP Express)", "pct": 54},
            {"label": "Vành đai 1 (15–22 km)", "pct": 24},
            {"label": "Vành đai 2 (25–42 km)", "pct": 16},
            {"label": "Vành đai 3 (45–55 km)", "pct": 6},
        ],
    }


# Đặt mount("/") ở cuối cùng để không ghi đè các route /api/...
app.mount("/", StaticFiles(directory=str(DOCS_DIR), html=True), name="docs")
