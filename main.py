# -*- coding: utf-8 -*-
"""
Máy chủ FastAPI v4.0 cho AeroTransit DongNai AI (Đội AEROTRANSIT, DNTU).
Tích hợp Gemini 4 Neon (thinkingLevel: low), đồng hồ thực tế GMT+7 và AI Concierge đa lượt.
"""

from __future__ import annotations

import random
import string
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional
from zoneinfo import ZoneInfo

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
VN_TZ = ZoneInfo("Asia/Ho_Chi_Minh")

app = FastAPI(
    title="AeroTransit DongNai AI",
    description="Trợ lý hành trình quá cảnh thông minh cho Cảng HKQT Long Thành",
    version="4.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class PlanRequest(BaseModel):
    layover_hours: float = Field(default=8.0, ge=1.0, le=24.0)
    flight_type: str = Field(default="international")
    visa_eligible: bool = Field(default=True)
    peak_traffic: bool = Field(default=False)
    arrival_time: str = Field(default="now")
    pace: str = Field(default="balanced")
    interests: List[str] = Field(default_factory=lambda: ["eco", "food", "culture"])
    language: str = Field(default="vi")


class VisionRequest(BaseModel):
    sample_id: Optional[str] = Field(default=None)
    image_base64: Optional[str] = Field(default=None)
    mime_type: str = Field(default="image/jpeg")
    language: str = Field(default="vi")


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=500)
    language: str = Field(default="vi")
    layover_hours: float = Field(default=8.0)
    visa_eligible: bool = Field(default=True)
    current_time: Optional[str] = Field(default=None)
    pace: str = Field(default="balanced")
    interests: List[str] = Field(default_factory=list)
    plan_context: Optional[Dict[str, Any]] = Field(default=None)
    history: List[Dict[str, str]] = Field(default_factory=list)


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
        "version": "4.0.0",
        "ai_configured": bool(_get_api_key()),
        "primary_model": PRIMARY_MODEL,
        "server_time_vn": datetime.now(VN_TZ).strftime("%H:%M:%S"),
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
        pace=req.pace,
    )
    story, model_used = await generate_ai_storytelling(
        plan=plan,
        language=req.language,
        pace=req.pace,
        interests=req.interests,
    )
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
    now_str = req.current_time or datetime.now(VN_TZ).strftime("%H:%M")
    reply, model_used = await ask_travel_assistant(
        question=req.question,
        language=req.language,
        layover_hours=req.layover_hours,
        visa_eligible=req.visa_eligible,
        current_time=now_str,
        pace=req.pace,
        interests=req.interests,
        plan_context=req.plan_context,
        history=req.history,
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
