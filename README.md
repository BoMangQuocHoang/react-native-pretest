# README — HƯỚNG DẪN CHẠY ỨNG DỤNG GHI NHỚ NHANH

## 1. Giới thiệu

Ứng dụng **Ghi nhớ nhanh** được xây dựng bằng **React Native** cho bài **Pre-Test E1 (E1-A)**. Ứng dụng cho phép người dùng nhập nội dung vào ô nhập liệu, nhấn **Lưu** để hiển thị nội dung đã lưu (bỏ qua nếu chỉ có khoảng trắng hoặc rỗng) và nhấn **Xóa** để đưa ứng dụng về trạng thái ban đầu (`Chưa lưu nội dung`).

- **Mã sinh viên:** `CD-CNTT18B13`
- **Mã lớp:** `CD-CNTT18B`
- **Ngày thực hiện:** `2026-12-03`
- **Link Expo Snack:** https://snack.expo.dev/@quochoang/kiem-tra-danh-gia-lan-1
- **GitHub Repository:** https://github.com/BoMangQuocHoang/react-native-pretest

---

## 2. Cấu trúc thư mục

```text
Bai kiem tra Lan 1/
├── App.js                  # Mã nguồn chính của ứng dụng Ghi nhớ nhanh
├── TRA_LOI.md              # Tài liệu trả lời bài Pre-Test E1
├── README.md               # Hướng dẫn chạy và kiểm thử ứng dụng
└── evidence/               # Ảnh minh chứng các thao tác kiểm thử
    ├── KetQua_Luu.png
    ├── KetQua_ChuoiRong.png
    ├── KetQua_KhoangTrang.png
    └── KetQua_Xoa.png
```

---

## 3. Hướng dẫn chạy ứng dụng

### Cách 1: Chạy trực tiếp trên Expo Snack (Khuyên dùng)

1. Mở đường dẫn Snack của bài làm:  
   https://snack.expo.dev/@quochoang/kiem-tra-danh-gia-lan-1
   *(Hoặc truy cập https://snack.expo.dev/, tạo một Snack mới và copy toàn bộ nội dung trong [App.js](./App.js) dán vào file `App.js` trên Snack).*
2. Kiểm tra trên trình giả lập ở khung bên phải:
   - Chọn tab **Web**, **Android**, hoặc **iOS** để chạy và tương tác trực tiếp trên trình duyệt.
3. Kiểm tra trên điện thoại cá nhân bằng **Expo Go**:
   - Cài đặt ứng dụng **Expo Go** trên điện thoại (Google Play / App Store).
   - Trên màn hình Expo Snack, chuyển sang tab **My Device** để hiển thị mã QR.
   - Mở **Expo Go** (hoặc Camera trên iOS) và quét mã QR để chạy ứng dụng trực tiếp trên điện thoại.

### Cách 2: Chạy cục bộ trên máy tính bằng Expo CLI (Tùy chọn)

Do repository hiện tại chỉ lưu mã nguồn `App.js` và tài liệu nộp bài (không kèm `package.json`), nếu muốn chạy cục bộ trên máy tính bạn thực hiện như sau:

1. Cài đặt **Node.js** (bản LTS) trên máy tính.
2. Tạo một dự án Expo trống mới:
   ```bash
   npx create-expo-app ghi-nho-nhanh --template blank
   cd ghi-nho-nhanh
   ```
3. Copy file `App.js` từ thư mục bài làm đè vào file `App.js` của dự án vừa tạo.
4. Khởi động máy chủ phát triển Expo:
   ```bash
   npx expo start
   ```
5. Quét mã QR hiển thị trên Terminal bằng ứng dụng **Expo Go** (Android/iOS) hoặc nhấn `w` để mở trên trình duyệt web.

---

## 4. Các thao tác kiểm thử & Hình ảnh minh họa

### T1 — Dữ liệu hợp lệ (Nhập nội dung và nhấn Lưu)
- **Trạng thái ban đầu:** Ô nhập trống, kết quả hiển thị `Chưa lưu nội dung`.
- **Thao tác:** Nhập `Xin chào!` rồi nhấn **Lưu**.
- **Kết quả:** Hiển thị `Nội dung đã lưu: Xin chào!`.

![T1 - Kết quả Lưu dữ liệu hợp lệ](./evidence/KetQua_Luu.png)

---

### T2 — Chuỗi rỗng (Nhấn Lưu khi ô nhập đang trống)
- **Trạng thái ban đầu:** Ô nhập trống, kết quả hiển thị `Chưa lưu nội dung`.
- **Thao tác:** Để trống ô nhập và nhấn **Lưu**.
- **Kết quả:** Không lưu dữ liệu rỗng, kết quả giữ nguyên `Chưa lưu nội dung`.

![T2 - Kết quả nhấn Lưu với chuỗi rỗng](./evidence/KetQua_ChuoiRong.png)

---

### T3 — Chuỗi chỉ có khoảng trắng
- **Trạng thái ban đầu:** Ô nhập trống.
- **Thao tác:** Nhập vài dấu cách rồi nhấn **Lưu**.
- **Kết quả mong đợi:** Hàm `luu()` kiểm tra `noiDung.trim() !== ''` nên không lưu nội dung chỉ có khoảng trắng, kết quả giữ nguyên `Chưa lưu nội dung`.

![T3 - Minh họa nhấn Lưu với chuỗi chỉ có khoảng trắng](./evidence/KetQua_KhoangTrang.png)

---

### T4 — Thao tác Xóa
- **Trạng thái ban đầu:** Ô nhập có nội dung và đã hiển thị kết quả đã lưu.
- **Thao tác:** Nhấn nút **Xóa**.
- **Kết quả:** Ô nhập được làm trống (hiện lại placeholder `Nhập nội dung...`) và kết quả quay về `Chưa lưu nội dung`.

![T4 - Kết quả sau khi nhấn nút Xóa](./evidence/KetQua_Xoa.png)
