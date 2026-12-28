# AeroTransit DongNai AI

> **Trợ lý AI Thiết kế Hành trình Quá cảnh Thông minh & Kết nối Văn hóa – Du lịch – OCOP Đô thị Sân bay Long Thành**  
> Đội thi: **AEROTRANSIT** — Ngành Trí tuệ Nhân tạo, Trường Đại học Công nghệ Đồng Nai (DNTU)  
> Cuộc thi: **Student Initiatives for Dong Nai – Sáng kiến sinh viên vì Đồng Nai (2026–2027)**

## Giới thiệu
**AeroTransit DongNai AI** giúp hành khách chờ nối chuyến tại Cảng hàng không quốc tế Long Thành biến thời gian chờ bay thành trải nghiệm khám phá Đồng Nai an toàn tuyệt đối giờ lên máy bay:
1. **Thiết kế chuyến đi (Safe-Return Planner):** Tự động trừ sẵn thời gian thủ tục sân bay, kẹt xe (hệ số `α`) và giữ dư **60 phút dự phòng cứng**, chỉ ra chính xác *giờ bắt buộc lên xe quay về sân bay*.
2. **Dịch món ăn & Văn hóa (AI Culture & Menu Lens):** Chụp ảnh hoặc chọn mẫu món ăn/làng nghề Đồng Nai để nghe câu chuyện văn hóa bằng 4 ngôn ngữ (`VI / EN / KO / JA`) và nhận cảnh báo dị ứng thực phẩm.
3. **Quà đặc sản tại sân bay (In-Terminal OCOP Express):** Với khách chờ ngắn (`< 4.5 giờ`) hoặc chưa có Visa nhập cảnh, hệ thống tự động đề xuất đặt đặc sản OCOP 4 sao Đồng Nai chuẩn xách tay giao tận cổng chờ.

## Kiến trúc Chạy kép (Dual-Mode)
- **GitHub Pages (Online 24/7):** Toàn bộ giao diện trong `./docs` tự chạy mượt trên trình duyệt (đọc `./docs/data/dongnai_data.json`, tính toán Safe-Return trực tiếp và tùy chọn gắn Gemini API Key cá nhân).
- **Local FastAPI Server:** Chạy `CHAY_WEB_DEMO.bat` trên Windows (hoặc `uvicorn main:app --reload`) để dùng backend Python (`backend/engine.py`, `backend/gemini_service.py`).

## Chạy thử trên máy tính
```bash
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000
```
Hoặc nhấp đúp file `CHAY_WEB_DEMO.bat` trên Windows.

## Triển khai GitHub Pages
1. Push mã nguồn lên GitHub (nhánh `main`).
2. Vào **Settings → Pages → Build and deployment → Source**: chọn **GitHub Actions** (hoặc **Deploy from a branch → `main` / `/docs`**).
3. Truy cập website công khai tại: `https://<username>.github.io/<repo-name>/`
