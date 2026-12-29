# -*- coding: utf-8 -*-
"""
Máy chủ FastAPI cho AeroTransit DongNai AI (Đội AEROTRANSIT, DNTU).
Tích hợp Gemini 4 Neon (mức suy luận thấp) qua biến môi trường GEMINI_API_KEY trong file .env.
"""

from __future__ import annotations

import random
import string
from pathlib import Path
from typing import List, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from backend.engine import calculate_time_budget, load_catalog
from backend.gemini_service import (
    PRIMARY_MODEL,
    _get_api_key,
    analyze_culture_image,
    ask_travel_assistant,
    generate_ai_storytelling,
)

BASE_DIR = Path(__file__).resolve().parent
DOCS_DIR = BASE_DIR / "docs"

app = FastAPI(
    title="AeroTransit DongNai AI",
    description="Trợ lý hành trình quá cảnh thông minh cho Cảng HKQT Long Thành",
    version="3.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class PlanRequest(BaseModel):
    layover_hours: float = Field(default=7.0, ge=1.0, le=24.0)
    flight_type: str = Field(default="international")
    visa_eligible: bool = Field(default=True)
    peak_traffic: bool = Field(default=False)
    arrival_time: str = Field(default="09:00")
    interests: List[str] = Field(default_factory=lambda: ["eco", "culture", "food"])
    language: str = Field(default="vi")


class VisionRequest(BaseModel):
    sample_id: Optional[str] = Field(default=None)
    image_base64: Optional[str] = Field(default=None)
    mime_type: str = Field(default="image/jpeg")
    language: str = Field(default="vi")


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=400)
    language: str = Field(default="vi")
    layover_hours: float = Field(default=7.0)
    visa_eligible: bool = Field(default=True)


class OcopOrderItem(BaseModel):
    product_id: str
    quantity: int = Field(default=1, ge=1, le=20)


class OcopOrderRequest(BaseModel):
    gate: str = Field(default="A08")
    passenger_name: str = Field(default="Transit Guest")
    flight_code: str = Field(default="VN128")
    items: List[OcopOrderItem]


@app.get("/api/health")
async def health_check():
    return {
        "status": "ok",
        "ai_configured": bool(_get_api_key()),
        "primary_model": PRIMARY_MODEL,
    }


@app.get("/api/catalog")
async def get_catalog():
    return load_catalog()


@app.post("/api/plan")
async def create_itinerary_plan(req: PlanRequest):
    plan = calculate_time_budget(
        layover_hours=req.layover_hours,
        flight_type=req.flight_type,
        visa_eligible=req.visa_eligible,
        peak_traffic=req.peak_traffic,
        arrival_time_str=req.arrival_time,
        interests=req.interests,
        buffer_minutes=60,
        language=req.language,
    )
    story, model_used = await generate_ai_storytelling(plan=plan, language=req.language)
    plan["ai_story"] = story
    plan["ai_live"] = bool(model_used)
    plan["ai_model"] = model_used
    return plan


@app.post("/api/vision")
async def analyze_vision(req: VisionRequest):
    return await analyze_culture_image(
        sample_id=req.sample_id,
        image_base64=req.image_base64,
        mime_type=req.mime_type,
        language=req.language,
    )


@app.post("/api/chat")
async def chat_with_assistant(req: ChatRequest):
    reply, model_used = await ask_travel_assistant(
        question=req.question,
        language=req.language,
        layover_hours=req.layover_hours,
        visa_eligible=req.visa_eligible,
    )
    return {"reply": reply, "ai_live": bool(model_used), "ai_model": model_used}


@app.post("/api/ocop-order")
async def create_ocop_order(req: OcopOrderRequest):
    catalog = load_catalog()
    product_map = {p["id"]: p for p in catalog["ocop_products"]}
    total_vnd = 0
    max_delivery = 15
    items_out = []
    for item in req.items:
        p = product_map.get(item.product_id)
        if not p:
            continue
        sub = p["price_vnd"] * item.quantity
        total_vnd += sub
        max_delivery = max(max_delivery, p["delivery_minutes"])
        items_out.append({"name": p["name"]["vi"], "quantity": item.quantity, "subtotal_vnd": sub})

    suffix = "".join(random.choices(string.digits, k=4))
    return {
        "order_code": f"LTIA-{suffix}",
        "gate": req.gate,
        "flight_code": req.flight_code,
        "passenger_name": req.passenger_name,
        "estimated_delivery_minutes": max_delivery,
        "total_vnd": total_vnd,
        "total_usd": round(total_vnd / 25000.0, 2),
        "items": items_out,
    }


app.mount("/", StaticFiles(directory=str(DOCS_DIR), html=True), name="docs")
