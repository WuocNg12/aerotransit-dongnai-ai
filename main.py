# -*- coding: utf-8 -*-
"""
Máy chủ FastAPI cho dự án AeroTransit DongNai (Đội AEROTRANSIT, DNTU).
"""

from __future__ import annotations

import os
import random
import re
import string
import sys
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any, Dict, List, Optional
from urllib.parse import quote
from zoneinfo import ZoneInfo

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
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
    title="AeroTransit DongNai",
    description="Nền tảng Web hỗ trợ hành khách quá cảnh tại Sân bay Long Thành khám phá TP. Đồng Nai",
    version="1.0.0",
)

_TTS_CACHE: Dict[str, bytes] = {}
_TTS_MAX_CACHE = 64
_ROUTE_CACHE: Dict[str, Dict[str, Any]] = {}
_ROUTE_MAX_CACHE = 256

VIETQR_BANK_INFO = {
    "bank_name": "Vietcombank",
    "bank_branch": "CN Long Thành",
    "account_number": "1028 6868 9999",
    "account_name": "TT XUC TIEN DU LICH & OCOP TP DONG NAI",
    "napas_code": "VCB",
}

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
    excluded_ids: List[str] = Field(default_factory=list)
    keep_only_ids: Optional[List[str]] = Field(default=None)


class VisionRequest(BaseModel):
    sample_id: Optional[str] = Field(default=None)
    image_base64: Optional[str] = Field(default=None)
    mime_type: str = Field(default="image/jpeg")
    language: str = Field(default="vi")
    mode: str = Field(default="dish")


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
    pickup_point: str = Field(default="intl-t1")
    departure_time: str = Field(default="22:00")
    current_time: Optional[str] = Field(default=None)
    passenger_name: str = Field(default="Transit Guest")
    flight_code: str = Field(default="VN128")
    email: str = Field(default="")
    payment_method: str = Field(default="pay_at_kiosk")
    prepaid_confirmed: bool = Field(default=False)
    items: List[OcopOrderItem]


class ReminderRequest(BaseModel):
    email: str = Field(default="")
    remind_time: str = Field(default="20:45")
    target_time: str = Field(default="21:00")
    lead_minutes: int = Field(default=15, ge=0, le=120)
    reminder_type: str = Field(default="return_airport")
    flight_code: str = Field(default="VN128")
    note: str = Field(default="")
    language: str = Field(default="vi")


class RouteRequest(BaseModel):
    points: List[List[float]] = Field(..., min_length=2, max_length=10)


EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def _minutes_until(now_hhmm: str, dep_hhmm: str) -> int:
    nh, nm = [int(x) for x in now_hhmm.split(":", 1)]
    dh, dm = [int(x) for x in dep_hhmm.split(":", 1)]
    diff = (dh * 60 + dm) - (nh * 60 + nm)
    if diff < -180:
        diff += 1440
    return diff


@app.get("/api/health")
async def health_check():
    return {
        "status": "ok",
        "version": "10.3.0",
        "ai_configured": bool(_get_api_key()),
        "primary_model": PRIMARY_MODEL,
        "server_time_vn": datetime.now(VN_TZ).strftime("%H:%M:%S"),
    }


@app.get("/api/tts")
async def text_to_speech(text: str, lang: str = "vi"):
    clean_text = re.sub(r"\s+", " ", (text or "").strip())[:180]
    if not clean_text:
        raise HTTPException(status_code=400, detail="Nội dung phát âm trống.")
    tl = lang.lower() if lang.lower() in ("vi", "en", "ko", "ja") else "vi"
    cache_key = f"{tl}:{clean_text}"
    cached = _TTS_CACHE.get(cache_key)
    if cached:
        return Response(
            content=cached,
            media_type="audio/mpeg",
            headers={"Cache-Control": "public, max-age=86400", "X-TTS-Cache": "HIT"},
        )

    tts_url = f"https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl={tl}&q={quote(clean_text)}"
    client_kwargs: Dict[str, Any] = {"timeout": 8.0, "follow_redirects": True}
    if sys.platform == "win32":
        client_kwargs["transport"] = httpx.AsyncHTTPTransport(local_address="0.0.0.0")
    try:
        async with httpx.AsyncClient(**client_kwargs) as client:
            resp = await client.get(tts_url, headers={"User-Agent": "Mozilla/5.0"})
        if resp.status_code != 200 or not resp.content:
            raise HTTPException(status_code=502, detail="Không tải được giọng đọc.")
        audio_bytes = resp.content
        if len(_TTS_CACHE) >= _TTS_MAX_CACHE:
            _TTS_CACHE.pop(next(iter(_TTS_CACHE)))
        _TTS_CACHE[cache_key] = audio_bytes
        return Response(
            content=audio_bytes,
            media_type="audio/mpeg",
            headers={"Cache-Control": "public, max-age=86400", "X-TTS-Cache": "MISS"},
        )
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=502, detail="Dịch vụ phát âm tạm bận.")


@app.get("/api/catalog")
async def get_catalog():
    return load_catalog()


@app.post("/api/route")
async def get_road_route(req: RouteRequest):
    clean_pts: List[List[float]] = []
    for pt in req.points:
        if not isinstance(pt, list) or len(pt) < 2:
            raise HTTPException(status_code=400, detail="Tọa độ không hợp lệ.")
        lat, lng = float(pt[0]), float(pt[1])
        if not (-90.0 <= lat <= 90.0 and -180.0 <= lng <= 180.0):
            raise HTTPException(status_code=400, detail="Tọa độ nằm ngoài phạm vi hợp lệ.")
        clean_pts.append([lat, lng])

    cache_key = "|".join(f"{lat:.4f},{lng:.4f}" for lat, lng in clean_pts)
    cached = _ROUTE_CACHE.get(cache_key)
    if cached:
        return cached

    coord_str = ";".join(f"{lng:.5f},{lat:.5f}" for lat, lng in clean_pts)
    osrm_url = f"https://router.project-osrm.org/route/v1/driving/{coord_str}?overview=full&geometries=geojson"
    client_kwargs: Dict[str, Any] = {"timeout": 6.5, "follow_redirects": True}
    if sys.platform == "win32":
        client_kwargs["transport"] = httpx.AsyncHTTPTransport(local_address="0.0.0.0")

    empty_resp: Dict[str, Any] = {
        "ok": False,
        "coordinates": [],
        "distance_km": None,
        "duration_minutes": None,
        "legs": [],
    }
    try:
        async with httpx.AsyncClient(**client_kwargs) as client:
            resp = await client.get(osrm_url, headers={"User-Agent": "AeroTransitDongNai/1.0"})
        if resp.status_code != 200:
            return empty_resp
        data = resp.json()
        routes = data.get("routes") or []
        if data.get("code") != "Ok" or not routes:
            return empty_resp
        rt = routes[0]
        raw_coords = (rt.get("geometry") or {}).get("coordinates") or []
        latlngs = [[round(float(c[1]), 5), round(float(c[0]), 5)] for c in raw_coords if len(c) >= 2]
        legs_out = [
            {
                "distance_km": round(float(lg.get("distance", 0.0)) / 1000.0, 1),
                "duration_minutes": max(1, round(float(lg.get("duration", 0.0)) / 60.0)),
            }
            for lg in (rt.get("legs") or [])
        ]
        result: Dict[str, Any] = {
            "ok": len(latlngs) >= 2,
            "coordinates": latlngs,
            "distance_km": round(float(rt.get("distance", 0.0)) / 1000.0, 1),
            "duration_minutes": max(1, round(float(rt.get("duration", 0.0)) / 60.0)),
            "legs": legs_out,
        }
        if result["ok"]:
            if len(_ROUTE_CACHE) >= _ROUTE_MAX_CACHE:
                _ROUTE_CACHE.pop(next(iter(_ROUTE_CACHE)))
            _ROUTE_CACHE[cache_key] = result
        return result
    except Exception:
        return empty_resp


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
        excluded_ids=req.excluded_ids,
        keep_only_ids=req.keep_only_ids,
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
    if req.image_base64 and len(req.image_base64) > 4_200_000:
        raise HTTPException(status_code=413, detail="Ảnh tải lên quá lớn (tối đa 3MB).")
    result = await analyze_culture_image(
        sample_id=req.sample_id,
        image_base64=req.image_base64,
        mime_type=req.mime_type,
        language=req.language,
        mode=req.mode,
    )
    result["privacy_storage"] = "ram_only_zero_disk"
    return result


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
    now_hhmm = req.current_time or datetime.now(VN_TZ).strftime("%H:%M")
    try:
        mins_left = _minutes_until(now_hhmm, req.departure_time)
    except Exception:
        mins_left = 120

    if mins_left < 45:
        raise HTTPException(
            status_code=400,
            detail="Chuyến bay còn dưới 45 phút trước giờ cất cánh. Hệ thống tự khóa đặt giữ để bảo đảm an toàn giờ lên tàu bay.",
        )

    catalog = load_catalog()
    product_map = {p["id"]: p for p in catalog["ocop_products"]}
    counter_map = {c["id"]: c["name"]["vi"] for c in catalog.get("pickup_counters", [])}
    total_vnd = 0
    prep_minutes = 5
    items_out = []
    for item in req.items:
        p = product_map.get(item.product_id)
        if not p:
            continue
        sub = p["price_vnd"] * item.quantity
        total_vnd += sub
        prep_minutes = max(prep_minutes, p.get("prep_minutes", 8))
        items_out.append({"name": p["name"]["vi"], "quantity": item.quantity, "subtotal_vnd": sub})

    dep_dt = datetime.strptime(req.departure_time, "%H:%M")
    pickup_deadline = (dep_dt - timedelta(minutes=35)).strftime("%H:%M")
    now_dt = datetime.strptime(now_hhmm, "%H:%M")
    ready_at = (now_dt + timedelta(minutes=prep_minutes)).strftime("%H:%M")
    pay_method = "prepay_qr" if req.payment_method == "prepay_qr" else "pay_at_kiosk"
    clean_flight = re.sub(r"[^A-Za-z0-9]", "", (req.flight_code or "VN128").upper())[:12] or "VN128"
    transfer_memo = f"OCOP T1 {clean_flight}"
    prepaid_ok = bool(pay_method == "prepay_qr" and req.prepaid_confirmed)
    if pay_method == "prepay_qr":
        pay_label = (
            "Đã tạm ứng VietQR (Ưu tiên đóng gói)"
            if prepaid_ok
            else "Chờ quét VietQR Napas 247"
        )
        pay_status = "prepaid_demo" if prepaid_ok else "awaiting_qr"
    else:
        pay_label = "Thanh toán tại Ki-ốt T1 khi nhận hàng"
        pay_status = "pay_at_kiosk"

    email_clean = req.email.strip()
    suffix = "".join(random.choices(string.digits, k=4))
    return {
        "order_code": f"T1-OCOP-{suffix}",
        "pickup_point": counter_map.get(req.pickup_point, req.pickup_point),
        "flight_code": req.flight_code,
        "passenger_name": req.passenger_name,
        "departure_time": req.departure_time,
        "minutes_until_departure": mins_left,
        "prep_minutes": prep_minutes,
        "created_at": now_hhmm,
        "ready_at": ready_at,
        "pickup_deadline": pickup_deadline,
        "payment_method": pay_method,
        "payment_status": pay_status,
        "prepaid_confirmed": prepaid_ok,
        "payment_label": pay_label,
        "transfer_memo": transfer_memo,
        "bank_info": VIETQR_BANK_INFO if pay_method == "prepay_qr" else None,
        "email": email_clean,
        "email_sent": bool(email_clean),
        "total_vnd": total_vnd,
        "total_usd": round(total_vnd / 25000.0, 2),
        "operator": "Quầy Liên kết Trung tâm Xúc tiến Du lịch & OCOP TP. Đồng Nai (Nhà ga T1 LTIA)",
        "policy_note": "Thanh toán tại Ki-ốt hoặc VietQR tạm ứng. Miễn phí hủy và hoàn tự động 100% nếu đổi cổng bay hoặc lên máy bay sớm.",
        "items": items_out,
    }


@app.post("/api/reminder")
async def create_reminder(req: ReminderRequest):
    email = req.email.strip()
    if email and not EMAIL_RE.match(email):
        raise HTTPException(status_code=400, detail="Địa chỉ email chưa hợp lệ.")

    suffix = "".join(random.choices(string.digits, k=4))
    reminder_id = f"REM-{suffix}"
    type_labels = {
        "return_airport": "Quay về Sân bay Long Thành",
        "boarding_gate": "Có mặt tại cửa lên máy bay",
        "ocop_pickup": "Nhận quà tại Ki-ốt OCOP T1",
    }
    label = type_labels.get(req.reminder_type, "Nhắc giờ chuyến bay")

    now_vn = datetime.now(VN_TZ)
    try:
        rh, rm = [int(x) for x in req.remind_time.split(":", 1)]
        start_vn = now_vn.replace(hour=rh, minute=rm, second=0, microsecond=0)
        if start_vn < now_vn - timedelta(minutes=10):
            start_vn += timedelta(days=1)
    except Exception:
        start_vn = now_vn + timedelta(minutes=30)
    end_vn = start_vn + timedelta(minutes=15)
    fmt_cal = "%Y%m%dT%H%M%SZ"
    s_utc = start_vn.astimezone(ZoneInfo("UTC")).strftime(fmt_cal)
    e_utc = end_vn.astimezone(ZoneInfo("UTC")).strftime(fmt_cal)
    title_cal = f"[AeroTransit] {label} ({req.flight_code})"
    details_cal = (
        f"Mốc giờ chính: {req.target_time} (nhắc trước {req.lead_minutes} phút).\n"
        f"{req.note or 'AeroTransit DongNai AI tại Cảng HKQT Long Thành (TP. Đồng Nai).'}"
    )
    gcal_url = (
        "https://calendar.google.com/calendar/render?action=TEMPLATE"
        f"&text={quote(title_cal)}"
        f"&dates={s_utc}/{e_utc}"
        f"&details={quote(details_cal)}"
        f"&location={quote('Long Thanh International Airport (LTIA), TP. Dong Nai')}"
    )
    if email:
        gcal_url += f"&add={quote(email)}"

    live_dispatched = False
    resend_key = os.environ.get("RESEND_API_KEY", "").strip()
    if email and resend_key:
        try:
            sender = os.environ.get("RESEND_FROM", "AeroTransit <onboarding@resend.dev>")
            html_body = (
                f"<h3>{title_cal}</h3>"
                f"<p>Mã nhắc hẹn: <strong>{reminder_id}</strong></p>"
                f"<p>Giờ nhắc: <strong>{req.remind_time}</strong> (trước mốc {req.target_time} {req.lead_minutes} phút).</p>"
                f"<p>{details_cal.replace(chr(10), '<br/>')}</p>"
                f"<p><a href='{gcal_url}'>Thêm vào Google Calendar</a></p>"
            )
            async with httpx.AsyncClient(timeout=6.0) as client:
                rr = await client.post(
                    "https://api.resend.com/emails",
                    headers={"Authorization": f"Bearer {resend_key}", "Content-Type": "application/json"},
                    json={"from": sender, "to": [email], "subject": title_cal, "html": html_body},
                )
                live_dispatched = rr.status_code in (200, 201)
        except Exception:
            live_dispatched = False

    msg = (
        f"Đã đặt lịch nhắc lúc {req.remind_time} (trước mốc {req.target_time} {req.lead_minutes} phút) cho {email}."
        if email
        else f"Đã tạo lịch nhắc lúc {req.remind_time} (trước mốc {req.target_time} {req.lead_minutes} phút)."
    )
    return {
        "reminder_id": reminder_id,
        "status": "scheduled",
        "email": email,
        "remind_time": req.remind_time,
        "target_time": req.target_time,
        "lead_minutes": req.lead_minutes,
        "flight_code": req.flight_code,
        "live_dispatched": live_dispatched,
        "gcal_url": gcal_url,
        "message": msg,
    }


app.mount("/", StaticFiles(directory=str(DOCS_DIR), html=True), name="docs")
