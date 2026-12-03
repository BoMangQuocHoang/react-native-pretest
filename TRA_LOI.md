# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CD-CNTT18B13
- Mã lớp: CD-CNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Đầu vào: Nhập nội dung vào ô nhập liệu
Nút Lưu: Lưu nội dung người dùng đã nhập.
Nút Xóa: Xóa nội dung đã nhập và đưa giao diện về trạng thái ban đầu.
Kết quả: Hiển thị nội dung đã lưu hoặc thông báo "Chưa lưu nội dung".

### 1.2. Các state và vai trò

noiDung: Dùng để lưu trữ nội dung người dùng nhập vào ô TextInput.
ketQua: Dùng để lưu trữ và hiển thị kết quả sau khi nhấn nút Lưu hoặc Xóa.

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập: Cập nhật nội dung vào state noiDung
Khi nhấn Lưu: Kiểm tra nội dung và hiển thị kết quả đã lưu.
Khi nhấn Xóa: Xóa nội dung nhập và đưa kết quả về trạng thái ban đầu.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống: Người dùng nhấn Lưu khi ô nhập trống
Cách xử lý: Kiểm tra dữ liệu, nếu trống thì không lưu và giữ kết quả cũ

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@quochoang/kiem-tra-danh-gia-lan-1

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

Dòng 6: onPress={increase()}.

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Hàm increase() được gọi ngay khi ứng dụng chạy thay vì khi nhấn nút, khiến count liên tục tăng và có thể gây lỗi lặp render.

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả là Chưa lưu nội dung.

**Hành động:**

Nhập Xin chào rồi nhấn Lưu.

**Kết quả mong đợi:**

Hiển thị Nội dung đã lưu: Xin chào.

**Kết quả quan sát:**

Nội dung đã lưu: Xin chào.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống, kết quả là Chưa lưu nội dung.

**Hành động:**

Nhấn nút Lưu khi ô nhập đang trống.

**Kết quả mong đợi:**

Kết quả vẫn giữ nguyên.

**Kết quả quan sát:**

Kết quả vẫn giữ nguyên.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập trống.

**Hành động:**

Nhập vài dấu cách rồi nhấn Lưu.

**Kết quả mong đợi:**

Không lưu nội dung, kết quả vẫn giữ nguyên.

**Kết quả quan sát:**

Chưa kiểm chứng (nếu chưa chạy thử).

**Kết luận:** Chưa kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có nội dung Xin chào, kết quả đã lưu nội dung.

**Hành động:**

Nhấn nút Xóa.

**Kết quả mong đợi:**

Ô nhập được làm trống, kết quả hiển thị Chưa lưu nội dung.

**Kết quả quan sát:**

Ô nhập trống, kết quả hiển thị Chưa lưu nội dung.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/BoMangQuocHoang/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
