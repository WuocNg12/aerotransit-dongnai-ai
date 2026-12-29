# AeroTransit DongNai

**AeroTransit DongNai: Nền tảng Web hỗ trợ hành khách quá cảnh tại Sân bay Long Thành khám phá TP. Đồng Nai**

- **Trang trải nghiệm trực tiếp:** [https://aerotransit-dongnai-ai.vercel.app](https://aerotransit-dongnai-ai.vercel.app)
- **Đội thi:** `AEROTRANSIT` (03 sinh viên năm 2 ngành Trí tuệ nhân tạo, Trường Đại học Công nghệ Đồng Nai - DNTU)
- **Cuộc thi:** *Student Initiatives for Dong Nai - Sáng kiến sinh viên vì Đồng Nai* (2026 - 2027)

## Ba chức năng chính

1. **Lập lịch trình quá cảnh an toàn:**
   - Đồng bộ đồng hồ thực tế **GMT+7**, tự động trừ thời gian thủ tục / soi chiếu an ninh (75 - 120 phút) và luôn giữ khoảng dự phòng tối thiểu **60 phút** trước giờ bay.
   - Lọc đúng theo **10 chủ đề trải nghiệm TP. Đồng Nai** trên dữ liệu **21 địa điểm thật** có giá vé, giờ mở cửa, khoảng cách theo 3 vành đai từ Nhà ga T1 và hình ảnh minh họa thực tế.
   - Hỗ trợ xử lý chuyến bay đêm, đặt nhắc hẹn trên thiết bị, xuất tệp lịch `.ics` hoặc gửi phiếu hẹn qua email tùy chọn và trợ lý hỏi đáp lịch trình.

2. **Ống kính Ẩm thực, Thực đơn & Văn hóa (4 ngôn ngữ):**
   - Hỗ trợ **Việt, Anh, Hàn, Nhật** với 3 chế độ tách biệt: *Món ăn & Dị ứng*, *Dịch Thực đơn & Biển giá* (quy đổi USD/KRW/JPY, cảnh báo dị ứng, đọc câu gọi món bằng tiếng Việt) và *Di sản & Làng nghề* (Văn miếu Trấn Biên 1715, Chùa Ông 1684, Gốm mỹ nghệ Biên Hòa).
   - Ảnh chụp được xóa thông tin vị trí (GPS/EXIF) ngay trên trình duyệt trước khi gửi phân tích và không lưu trữ trên máy chủ.

3. **Quầy OCOP Nhà ga T1 (Đặt giữ trước & Nhận nhanh):**
   - Số hóa **08 đặc sản OCOP tiêu biểu TP. Đồng Nai** tại 03 điểm nhận trong Nhà ga T1 (ki-ốt cách ly Quốc tế, ki-ốt cách ly Quốc nội và tủ giữ hàng sảnh đi).
   - Chuẩn bị trong **5 - 8 phút**, đóng gói đúng quy định an ninh hàng không đối với đặc sản dạng lỏng, tự khóa đơn trước giờ bay **45 phút** và hỗ trợ mã thanh toán **VietQR Napas 247**.

## Tài liệu kèm theo
- Xem [TAI_LIEU_KY_THUAT.md](./TAI_LIEU_KY_THUAT.md) để nắm cấu trúc mã nguồn, công thức tính thời gian an toàn và cách chạy thử trên máy tính cục bộ.

## Chạy thử nhanh

```bash
pip install -r requirements.txt
cp .env.example .env   # Tùy chọn: điền GEMINI_API_KEY
uvicorn main:app --reload --port 8000
```

Mở trình duyệt tại `http://127.0.0.1:8000`.
