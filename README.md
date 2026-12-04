# DuongLap Kid Studio — Phần mềm Học Toán Tiểu Học (Lớp 1 – Lớp 5)

Ứng dụng **portable `.exe` tự chạy không cần cài đặt** dành cho học sinh tiểu học Việt Nam (từ Lớp 1 đến Lớp 5), hoạt động **100% ngoại tuyến (offline)** và tự động lưu tiến độ học tập ngay cạnh tệp `.exe`.

---

## Tính năng nổi bật

1. **Đầy đủ chương trình Toán Tiểu học Lớp 1 – Lớp 5 (25 chủ đề)**
   - **Lớp 1:** Đếm số phạm vi 20, So sánh số (`>`, `<`, `=`), Cộng trừ phạm vi 10, Cộng trừ không nhớ phạm vi 100, Hình phẳng & Xem giờ đúng.
   - **Lớp 2:** Cộng trừ có nhớ phạm vi 100, Cộng trừ phạm vi 1000 & Tìm `x`, Bảng nhân chia 2 & 5, Xem đồng hồ (giờ hơn 15/30 phút) & Đơn vị đo, Giải toán có lời văn (nhiều hơn, ít hơn).
   - **Lớp 3:** Bảng nhân chia 3–9, Nhân chia số 2–3 chữ số (có dư & không dư), Tính giá trị biểu thức, Chu vi & Diện tích hình vuông/chữ nhật, Toán gấp/giảm nhiều lần & Rút về đơn vị.
   - **Lớp 4:** Số tự nhiên lớn & Tính thuận tiện, Tìm số trung bình cộng, Khái niệm/rút gọn/so sánh phân số, Cộng trừ nhân chia phân số, Toán tìm hai số khi biết Tổng – Hiệu.
   - **Lớp 5:** Phép tính số thập phân, Tỉ số phần trăm, Diện tích tam giác/hình thang/hình tròn, Thể tích hình hộp chữ nhật & lập phương, Toán chuyển động đều (`v`, `s`, `t`).

2. **Luyện tập thông minh & Thi thử tính giờ**
   - Tự động sinh hàng nghìn bài toán mới mỗi lần luyện tập, không bị trùng lặp.
   - Hỗ trợ song song **chọn đáp án trắc nghiệm** và **tự nhập đáp số** (kèm bàn phím số trực quan trên màn hình, chấp nhận cả dấu phẩy `,` và dấu chấm `.` cho số thập phân, cũng như phân số tương đương).
   - Chế độ **Thi thử tính giờ** tổng hợp theo từng khối lớp.

3. **Minh họa trực quan & Giải thích từng bước**
   - 13 loại hình minh họa SVG tự động vẽ theo đúng con số của đề bài: đếm trái cây/ngôi sao, tia số nhảy bước, khối chục – đơn vị, cân so sánh, đồng hồ kim, mảng chấm phép nhân, bánh phân số, hình học phẳng có kích thước, hình hộp 3D, sơ đồ đoạn thẳng, lưới 100 ô phần trăm và sơ đồ chuyển động.
   - Có nút **Gợi ý từ Cú Mèo** trước khi trả lời và **Giải thích từng bước** chi tiết khi làm sai (hoặc xem lại sau khi làm đúng).

4. **Trò chơi hóa & Động lực học tập**
   - Tích lũy **sao thưởng**, **điểm kinh nghiệm (XP)**, **10 cấp độ danh hiệu**, **chuỗi ngày học liên tiếp**, **12 huy hiệu thành tích**, 6 nhân vật thú cưng đáng yêu và hiệu ứng âm thanh vui nhộn tạo bằng Web Audio (chạy hoàn toàn offline).
   - Hỗ trợ **nhiều hồ sơ học sinh** trên cùng một máy (ví dụ: anh Lớp 5, em Lớp 1).

5. **Góc Phụ Huynh**
   - Có **khóa bảo vệ phụ huynh** (phép nhân nhanh, có thể bật/tắt).
   - Thống kê tổng quan, biểu đồ mức độ thành thạo từng chủ đề theo khối lớp.
   - Tự động phát hiện **chủ đề bé còn yếu (< 75%)** và tạo ngay bài ôn tập riêng chỉ với 1 cú nhấp.
   - Lưu chi tiết lịch sử làm bài và danh sách câu làm sai để phụ huynh kèm con ôn luyện; hỗ trợ xuất/nhập tệp sao lưu `.json`.

---

## Cách chạy nhanh trên Windows (không cần cài đặt)

1. Tải tệp `DuongLap-ToanTieuHoc.exe` từ mục **Releases** của kho GitHub này (hoặc tự biên dịch ra thư mục `dist/`) về máy tính Windows (Windows 10 / 11 64-bit).
2. Nhấp đúp chuột vào `DuongLap-ToanTieuHoc.exe` để mở ngay cửa sổ ứng dụng (dùng Windows WebView2 tích hợp sẵn, tự động dự phòng mở Edge/Chrome chế độ cửa sổ nếu máy Windows cũ chưa có WebView2).
3. Toàn bộ tiến độ học tập được tự động lưu vào tệp `duonglap-math-data.json` nằm cùng thư mục với tệp `.exe` (có thể chép cả thư mục vào USB để mang đi học ở máy khác).

---

## Cấu trúc dự án & Tự biên dịch

- `frontend/` — Giao diện React + TypeScript + Vite + Vanilla CSS và bộ sinh toán học + kiểm thử Vitest.
- `desktop/` — Ứng dụng Go nhúng sẵn toàn bộ giao diện (`go:embed`), cung cấp API lưu dữ liệu cục bộ `/api/state` và mở cửa sổ Windows native (`go-webview2`).
- `build-windows.sh` — Script build một lệnh trên Linux/macOS để xuất `dist/DuongLap-ToanTieuHoc.exe`.
- `build-windows.bat` — Script build một lệnh trực tiếp trên Windows.
- `.github/workflows/build.yml` — GitHub Actions tự động chạy test và xuất file `.exe` artifact.

### Phát triển giao diện (Web dev mode)
```bash
cd frontend
npm install
npm test
npm run dev
```

### Tự biên dịch file `.exe` portable
- Trên Linux / macOS:
  ```bash
  ./build-windows.sh
  ```
- Trên Windows: nhấp đúp `build-windows.bat`.
