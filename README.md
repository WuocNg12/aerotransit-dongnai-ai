# AeroTransit DongNai (v10.3)

Nền tảng Web thông minh hỗ trợ hành khách quá cảnh tại **Cảng Hàng không Quốc tế Long Thành (LTIA)** khám phá **Thành phố Đồng Nai** an toàn, bản địa và trọn vẹn.

- **Trang trải nghiệm thực tế (Live 24/7):** [https://aerotransit-dongnai-ai.vercel.app](https://aerotransit-dongnai-ai.vercel.app)
- **Đội thi:** `AEROTRANSIT` (03 sinh viên năm 2 ngành Trí tuệ nhân tạo, Trường Đại học Công nghệ Đồng Nai - DNTU)
- **Cuộc thi:** *Student Initiatives for Dong Nai - Sáng kiến sinh viên vì Đồng Nai* (2026 - 2027)

## Ba phân hệ cốt lõi

1. **Lập lịch trình quá cảnh an toàn (Safe-Return Planner):**
   - Đồng bộ đồng hồ thời gian thực **GMT+7**, tự động khấu trừ thủ tục xuất nhập cảnh / soi chiếu an ninh (75 - 120 phút) và luôn giữ vùng đệm an toàn tối thiểu **60 phút** trước giờ bay.
   - Lọc cứng theo **10 chủ đề trải nghiệm đặc trưng TP. Đồng Nai** (kiểm thử ma trận `160/160` kịch bản đạt `0` gợi ý lệch chủ đề) trên tập dữ liệu **21 địa điểm thật** có ảnh xác minh, giá vé, giờ mở cửa và khoảng cách theo 3 vành đai LTIA.
   - Tự động xử lý chuyến bay đêm đón giờ mở cửa sáng hôm sau, hỗ trợ đặt nhắc hẹn trên thiết bị / xuất `.ICS` / gửi email phiếu hẹn tùy chọn và tích hợp **Trợ lý Hành trình** hội thoại theo ngữ cảnh.

2. **Ống kính Ẩm thực, Thực đơn & Văn hóa 4 ngôn ngữ (VI / EN / KO / JA):**
   - Ba chế độ độc lập: *Món ăn & Dị ứng* (`11+` mẫu đặc sản địa phương), *Dịch Thực đơn & Biển giá* (`3` thực đơn song ngữ mẫu + tải ảnh bất kỳ, quy đổi USD/KRW/JPY, cảnh báo dị ứng, tạo câu gọi món kèm giọng đọc Tiếng Việt chuẩn MP3) và *Di sản & Làng nghề* (Văn miếu Trấn Biên 1715, Chùa Ông 1684, Gốm mỹ nghệ Biên Hòa).
   - Tự động xóa dữ liệu GPS/EXIF ngay trên trình duyệt trước khi gửi phân tích và không lưu trữ ảnh gốc lên máy chủ.

3. **Quầy OCOP Nhà ga T1 (Đặt giữ trước & Nhận nhanh Click & Collect):**
   - Số hóa **08 đặc sản OCOP 4 sao TP. Đồng Nai** (Bưởi Tân Triều, Hạt điều rang muối, Chén Gốm Biên Hòa, Mít sấy Long Khánh, Rượu bưởi 100ml, Cà phê Đất Đỏ, Mật ong Trị An 2x45ml, Combo Bánh sữa Long Thành) gắn với 03 điểm nhận trong Nhà ga T1.
   - Chuẩn bị nhanh trong **5 - 8 phút**, niêm phong túi an ninh **STEBs** với chất lỏng `<= 100 ml`, tự khóa đơn trước giờ bay **45 phút**, hỗ trợ mã thanh toán **VietQR Napas 247** và hủy/hoàn 100% nếu đổi cổng.

## Khả năng tiếp cận & Đa thiết bị
- Tối ưu hiển thị mượt trên Máy tính, iPad và Điện thoại di động (`375px+`, không tràn lề ngang).
- Hỗ trợ chuyển đổi giao diện **Sáng / Tối** và tăng giảm cỡ chữ (**A+ / A-**) phù hợp nhiều lứa tuổi.
- Hỗ trợ 4 ngôn ngữ giao diện: **Tiếng Việt, English, 한국어, 日本語**.

## Kiến trúc kỹ thuật
- **Frontend:** HTML5 / CSS3 / Vanilla JavaScript (`docs/`) gọn nhẹ, tải nhanh, không cần cài ứng dụng.
- **Backend:** FastAPI Serverless (`main.py`, `backend/engine.py`, `backend/gemini_service.py`) triển khai trên Vercel.
- **AI & Dự phòng an toàn:** Tích hợp Google Gemini API phía máy chủ (bảo mật khóa qua biến môi trường `GEMINI_API_KEY`, không công khai trong repo), kết hợp bộ lập lịch tất định (deterministic fallback) để luôn trả kết quả an toàn khi mất kết nối AI.
- **Dữ liệu địa phương:** `docs/data/dongnai_data.json` (21 địa điểm, 8 sản phẩm OCOP, 3 quầy T1, 11 mẫu văn hóa/ẩm thực, 3 thực đơn song ngữ).

## Chạy thử trên máy tính cục bộ

```bash
pip install -r requirements.txt
cp .env.example .env   # Điền GEMINI_API_KEY nếu muốn gọi trực tiếp Gemini API
uvicorn main:app --reload --port 8000
```

Mở trình duyệt tại `http://127.0.0.1:8000`.
