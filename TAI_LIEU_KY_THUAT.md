# Tài liệu Kỹ thuật Dự án AeroTransit DongNai

**Đội thi:** `AEROTRANSIT` (Trường Đại học Công nghệ Đồng Nai - DNTU)  
**Tên sáng kiến:** AeroTransit DongNai: Nền tảng Web hỗ trợ hành khách quá cảnh tại Sân bay Long Thành khám phá TP. Đồng Nai  
**Trang trải nghiệm:** [https://aerotransit-dongnai-ai.vercel.app](https://aerotransit-dongnai-ai.vercel.app)

---

## 1. Cấu trúc mã nguồn

| Đường dẫn | Vai trò |
| :--- | :--- |
| `main.py` | Máy chủ FastAPI cung cấp các API lập lịch, ống kính ẩm thực/thực đơn/văn hóa, đặt giữ quà OCOP, tạo mã nhắc hẹn `.ics` và phát âm tiếng Việt (`/api/tts`). |
| `backend/engine.py` | Thuật toán lập lịch trình quá cảnh an toàn (`calculate_time_budget`), lọc theo đúng chủ đề, khớp khung giờ mở cửa thực tế GMT+7 và bố trí nghỉ đêm cho hành khách nối chuyến dài. |
| `backend/gemini_service.py` | Lớp kết nối dịch vụ Gemini API phục vụ phân tích ảnh thực đơn/món ăn/di sản và trợ lý hội thoại; có cơ chế trả lời dự phòng khi mất kết nối API. |
| `docs/index.html` | Giao diện web gồm 3 phân hệ: Lịch trình, Ống kính Ẩm thực/Thực đơn/Văn hóa và Quầy OCOP Nhà ga T1. |
| `docs/styles.css` | Định dạng giao diện đáp ứng đa thiết bị (máy tính, máy tính bảng, điện thoại `375px+`), hỗ trợ chế độ Sáng/Tối và điều chỉnh cỡ chữ. |
| `docs/app.js` | Xử lý tương tác phía trình duyệt, đa ngôn ngữ (`vi`, `en`, `ko`, `ja`), xóa dữ liệu EXIF/GPS tạm trước khi gửi ảnh phân tích và quản lý nhắc hẹn/đơn giữ hàng. |
| `docs/data/dongnai_data.json` | Dữ liệu địa phương đã tổng hợp gồm 21 địa điểm du lịch/ẩm thực/di sản TP. Đồng Nai, 8 đặc sản OCOP, 3 điểm nhận tại Nhà ga T1, 11 mẫu ẩm thực/di sản và 3 thực đơn song ngữ mẫu. |
| `docs/images/` | Hình ảnh minh họa thực tế của địa điểm, món ăn và sản phẩm đặc sản Đồng Nai. |
| `vercel.json` | Cấu hình triển khai Serverless trên Vercel. |
| `CHAY_WEB_DEMO.bat` | Kịch bản khởi chạy nhanh máy chủ thử nghiệm trên Windows. |

---

## 2. Nguyên lý tính toán lịch trình an toàn

Hệ thống tách riêng phần tính toán giờ quay lại sân bay trong `backend/engine.py` thay vì để mô hình ngôn ngữ tự ước lượng thời gian. Công thức ngân sách thời gian khả dụng:

```text
T_kha_dung = T_noi_chuyen - (T_thu_tuc + T_du_phong) - (2 * T_di_chuyen_xa_nhat + T_noi_chang) * alpha
```

Trong đó:
- `T_thu_tuc`: 120 phút đối với chuyến bay quốc tế, 75 phút đối với chuyến bay nội địa.
- `T_du_phong`: tối thiểu 60 phút trước giờ đóng cửa khởi hành.
- `alpha`: hệ số giao thông (`1.0` giờ bình thường, `1.2` giờ cao điểm trục Quốc lộ 51).
- Mỗi điểm dừng chỉ được đưa vào lịch trình khi khoảng thời gian tham quan nằm trọn trong giờ mở cửa thực tế của cơ sở đó và khớp đúng chủ đề người dùng đã chọn.

---

## 3. Bảo mật và cấu hình môi trường

- Khóa API kết nối dịch vụ Gemini (`GEMINI_API_KEY`) được lưu qua biến môi trường trên máy chủ (hoặc file `.env` cục bộ đã được `.gitignore` loại trừ khỏi Git).
- Ảnh người dùng tải lên để tra cứu món ăn/thực đơn được xử lý tạm trên trình duyệt để loại bỏ thông tin vị trí (GPS/EXIF) và không lưu trữ ảnh gốc trên máy chủ.
- Khi chưa cấu hình `GEMINI_API_KEY` hoặc khi đường truyền gián đoạn, hệ thống vẫn đảm bảo chức năng lập lịch trình an toàn và tra cứu dữ liệu mẫu hoạt động bình thường.

---

## 4. Hướng dẫn chạy cục bộ

```bash
pip install -r requirements.txt
cp .env.example .env   # Tùy chọn: điền GEMINI_API_KEY để bật phân tích ảnh trực tuyến
uvicorn main:app --reload --port 8000
```

Truy cập `http://127.0.0.1:8000` trên trình duyệt. Trên Windows có thể nhấp đúp `CHAY_WEB_DEMO.bat`.
