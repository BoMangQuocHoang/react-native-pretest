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
└── evidence/               # Ảnh chụp kết quả chạy thực tế
    ├── KetQua_Luu.png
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

## 4. Hướng dẫn kiểm tra nhanh các chức năng

1. **Trạng thái mặc định:** Màn hình hiển thị tiêu đề `Ghi nhớ nhanh`, ô nhập có placeholder `Nhập nội dung...`, hai nút `Lưu`, `Xóa` và dòng kết quả `Chưa lưu nội dung`.
2. **Kiểm tra nút Lưu (dữ liệu hợp lệ):** Nhập `Xin chào` -> nhấn **Lưu** -> kết quả hiển thị `Nội dung đã lưu: Xin chào`.
3. **Kiểm tra dữ liệu rỗng / chỉ có khoảng trắng:** Để trống ô nhập (hoặc chỉ nhập dấu cách) -> nhấn **Lưu** -> kết quả không thay đổi.
4. **Kiểm tra nút Xóa:** Nhấn **Xóa** -> ô nhập được xóa trống và kết quả quay về `Chưa lưu nội dung`.

---

## 5. Hình ảnh kết quả thực tế

### Kết quả khi lưu nội dung

![Kết quả khi lưu nội dung](./evidence/KetQua_Luu.png)

### Kết quả khi xóa nội dung

![Kết quả khi xóa nội dung](./evidence/KetQua_Xoa.png)
