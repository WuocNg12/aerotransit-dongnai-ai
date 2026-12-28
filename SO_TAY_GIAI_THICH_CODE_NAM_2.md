# Sổ tay Giải thích Code & Hướng dẫn Cầm tay cho Sinh viên Năm 2
**Dự án:** AeroTransit DongNai AI  
**Đội thi:** AEROTRANSIT — Ngành Trí tuệ Nhân tạo, Trường ĐH Công nghệ Đồng Nai (DNTU)

Chào 3 bạn! Toàn bộ bản Web Prototype này được viết **tối giản, sạch sẽ, không dùng framework rườm rà**, để sinh viên năm 2 chỉ cần đọc 15 phút là **hiểu 100% nguyên lý và tự tin trả lời Ban Giám khảo**.

---

## 1. Cách chạy Web App trong 5 giây (Chỉ 1 cú nhấp chuột)
1. Mở thư mục `F:\Student Initiatives for Dong Nai\aerotransit_app\`.
2. Nhấp đúp vào file **`CHAY_WEB_DEMO.bat`**.
3. Đợi 2 giây, trình duyệt tự mở địa chỉ `http://127.0.0.1:8000`.
4. **Không cần cài đặt thêm gì**, không cần Internet vẫn chạy demo mượt mà!

*(Mẹo nếu gửi thư mục này sang laptop của 2 bạn khác trong nhóm: trên máy mới chỉ cần chạy 1 dòng `pip install -r requirements.txt` rồi nhấp đúp `CHAY_WEB_DEMO.bat` là chạy).*

---

## 2. Sơ đồ thư mục (Mỗi file làm đúng 1 nhiệm vụ)

| Đường dẫn file | Vai trò (Giải thích bình dân) | Ai trong nhóm nên đọc kỹ |
| :--- | :--- | :--- |
| `data/dongnai_data.json` | **"Kho dữ liệu sạch" (Local RAG):** Chứa 12 địa điểm thật quanh sân bay Long Thành, 6 đặc sản OCOP, 4 mẫu món ăn/gốm để AI không bịa thông tin. | Cả 3 bạn (có thể mở sửa/thêm địa điểm bằng Notepad hoặc VS Code). |
| `backend/engine.py` | **"Bộ não Toán học" (`Safe-Return Time-Budget`):** Là các phép cộng trừ nhân chia + `if/else` để tính xem khách có đủ giờ ra khỏi sân bay hay phải khóa ở nhà ga. | Thành viên 01 (Logic Python & AI). |
| `backend/gemini_service.py` | **"Cầu nối AI":** Nếu có dán `Gemini API Key` thì gọi Google Gemini 2.5 Flash thật; nếu mất mạng hoặc chưa có Key thì tự dùng câu trả lời dự phòng mượt mà. | Thành viên 01 (Logic Python & AI). |
| `main.py` | **"Tổng đài nhận yêu cầu" (FastAPI):** Nhận nút bấm từ Web, gọi `engine.py` và `gemini_service.py`, rồi trả kết quả JSON về lại Web. | Thành viên 01 & 02. |
| `static/index.html`, `styles.css`, `app.js` | **"Mặt tiền Giao diện Web":** Vẽ màn hình đẹp, thanh thời gian, radar 3 vành đai, tab quét ảnh `AI Lens`, giỏ `OCOP Express` và `Dashboard`. | Thành viên 02 (Web UI). |
| `CHAY_WEB_DEMO.bat` | File bấm đúp để khởi động ngay trên Windows. | Cả 3 bạn. |

---

## 3. Cách lấy `Gemini API Key` miễn phí (0 đồng, mất 2 phút) để demo AI thật
1. Truy cập `https://aistudio.google.com/apikey` và đăng nhập bằng Gmail.
2. Nhấn **Create API Key** → Sao chép đoạn mã bắt đầu bằng `AIza...`.
3. Mở Web `AeroTransit DongNai AI`, nhấn nút **Cấu hình Gemini API** ở góc phải trên → Dán mã vào và nhấn **Lưu khóa**.
4. **Lưu ý an toàn:** Không dán API Key công khai lên Facebook hoặc GitHub. Nếu hội trường Chung kết mất Wi-Fi, cứ để trống Key — Web tự chuyển sang chế độ `Demo Sẵn sàng (Offline)` chạy mượt không lỗi!

---

## 4. Bộ 3 câu hỏi "tủ" nếu Ban Giám khảo hỏi về Code
- **BGK hỏi:** *"Hệ thống làm sao tránh việc AI bịa địa điểm không có thật ở Đồng Nai?"*  
  → **Trả lời:** Toàn bộ khoảng cách và địa danh được khóa trong file dữ liệu kiểm chứng `data/dongnai_data.json` (**Local RAG**). Hàm `calculate_time_budget()` lọc địa điểm bằng Python trước, rồi mới gửi danh sách hợp lệ đó cho Gemini viết thuyết minh.
- **BGK hỏi:** *"Tại sao không để AI tự tính giờ quay lại sân bay?"*  
  → **Trả lời:** Mô hình ngôn ngữ lớn (LLM) dễ ước lượng sai thời gian. Nhóm tách riêng mô-đun toán học tất định `backend/engine.py` với công thức:
  `T_khả_dụng = T_quá_cảnh - (T_nhập_cảnh + T_an_ninh + 2 × T_di_chuyển × α_giao_thông + 60p dự phòng)`.
- **BGK hỏi:** *"Nếu khách quá cảnh không có Visa thì sao?"*  
  → **Trả lời:** Nhấn nút **Kịch bản A** trên Web Demo để BGK thấy ngay hệ thống tự động bật `IN_TERMINAL_SAFE`, khóa gợi ý ra ngoài và chuyển sang giới thiệu văn hóa số + đặt đặc sản **OCOP Express** giao tận cổng chờ nhà ga.
