# 🌸 Orchid Shop - Lab 6: Fetch API

Ứng dụng quản lý bộ sưu tập hoa lan với React, Redux Toolkit, và MockAPI.io

## 📋 Mục Lục

- [Giới Thiệu](#giới-thiệu)
- [Công Nghệ Sử Dụng](#công-nghệ-sử-dụng)
- [Tính Năng](#tính-năng)
- [Yêu Cầu Hệ Thống](#yêu-cầu-hệ-thống)
- [Cài Đặt](#cài-đặt)
- [Cấu Hình](#cấu-hình)
- [Chạy Ứng Dụng](#chạy-ứng-dụng)
- [Cấu Trúc Thư Mục](#cấu-trúc-thư-mục)
- [Hướng Dẫn Sử Dụng](#hướng-dẫn-sử-dụng)

## 🌟 Giới Thiệu

Orchid Shop là ứng dụng web quản lý bộ sưu tập hoa lan, được xây dựng như một phần của Lab 6 - Fetch API. Ứng dụng cho phép người dùng:

- ✅ Đăng nhập bằng Google OAuth
- ✅ Xem danh sách hoa lan
- ✅ Xem chi tiết từng hoa lan
- ✅ Thêm hoa lan mới (khi đã đăng nhập)
- ✅ Chỉnh sửa thông tin hoa lan (khi đã đăng nhập)
- ✅ Xóa hoa lan (khi đã đăng nhập)

## 💻 Công Nghệ Sử Dụng

- **React** (v19.1.1) - Thư viện UI
- **Redux Toolkit** - Quản lý state
- **React Router DOM** (v7) - Điều hướng
- **Axios** - HTTP client
- **Formik** - Quản lý form
- **Yup** - Validation schema
- **Google OAuth** (@react-oauth/google) - Xác thực
- **MockAPI.io** - Backend RESTful API
- **Vite** - Build tool

## ✨ Tính Năng

### 1. Xác Thực (Authentication)
- Đăng nhập bằng Google OAuth
- Lưu trữ thông tin user trong Redux
- Protected routes cho các chức năng CRUD

### 2. CRUD Operations
- **Create**: Thêm hoa lan mới với form validation
- **Read**: Xem danh sách và chi tiết hoa lan
- **Update**: Chỉnh sửa thông tin hoa lan
- **Delete**: Xóa hoa lan với xác nhận

### 3. Form Validation
- Validation với Formik và Yup
- Hiển thị lỗi real-time
- Preview ảnh khi nhập URL

### 4. UI/UX
- Giao diện đẹp, hiện đại
- Responsive trên mọi thiết bị
- Loading states và error handling
- Animations mượt mà

## 📦 Yêu Cầu Hệ Thống

- Node.js (v16 trở lên)
- npm hoặc yarn
- Trình duyệt hiện đại (Chrome, Firefox, Edge, Safari)

## 🚀 Cài Đặt

### 1. Clone Repository

```bash
git clone <repository-url>
cd orchid-lab6
```

### 2. Cài Đặt Dependencies

```bash
npm install
```

## ⚙️ Cấu Hình

### 1. MockAPI.io

Ứng dụng đã được cấu hình với MockAPI.io. Nếu bạn muốn sử dụng API của riêng bạn:

1. Truy cập [mockapi.io](https://mockapi.io/)
2. Tạo một project mới
3. Tạo resource tên `orchids` với các trường:
   - `name` (string)
   - `price` (number)
   - `category` (string)
   - `image` (string - URL)
   - `color` (string - optional)
   - `origin` (string - optional)
   - `description` (string - optional)
   - `isNatural` (boolean - optional)

4. Cập nhật URL trong `src/api/orchidApi.js`:

```javascript
const API_URL = "YOUR_MOCKAPI_URL_HERE";
```

### 2. Google OAuth

Để sử dụng tính năng đăng nhập Google:

1. Truy cập [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo một project mới hoặc chọn project có sẵn
3. Bật Google+ API
4. Tạo OAuth 2.0 credentials (Web application)
5. Thêm `http://localhost:5173` vào Authorized JavaScript origins
6. Copy Client ID

7. Cập nhật Client ID trong `src/main.jsx`:

```javascript
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com";
```

## 🏃 Chạy Ứng Dụng

### Development Mode

```bash
npm run dev
```

Ứng dụng sẽ chạy tại: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Cấu Trúc Thư Mục

```
orchid-lab6/
├── src/
│   ├── api/              # API services
│   │   └── orchidApi.js  # Orchid API calls (CRUD)
│   ├── components/       # Reusable components
│   │   └── Layout.jsx    # Layout với navigation
│   ├── pages/            # Page components
│   │   ├── Home.jsx      # Trang chủ - danh sách orchids
│   │   ├── Detail.jsx    # Trang chi tiết orchid
│   │   ├── Login.jsx     # Trang đăng nhập Google
│   │   ├── CreateOrEdit.jsx  # Trang thêm/sửa orchid
│   │   ├── About.jsx     # Trang giới thiệu
│   │   └── Contact.jsx   # Trang liên hệ
│   ├── store/            # Redux store
│   │   ├── store.js      # Redux store configuration
│   │   ├── authSlice.js  # Auth state management
│   │   └── orchidSlice.js # Orchid state management
│   ├── styles/           # CSS files
│   │   ├── Layout.css
│   │   ├── Home.css
│   │   ├── Detail.css
│   │   ├── Login.css
│   │   ├── CreateOrEdit.css
│   │   ├── About.css
│   │   └── Contact.css
│   ├── App.jsx
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## 📖 Hướng Dẫn Sử Dụng

### 1. Đăng Nhập

1. Mở ứng dụng tại `http://localhost:5173`
2. Click vào nút "Đăng nhập" trên navigation bar
3. Hoặc truy cập trực tiếp `/login`
4. Click vào nút "Sign in with Google"
5. Chọn tài khoản Google của bạn
6. Sau khi đăng nhập thành công, bạn sẽ được redirect về trang chủ

### 2. Xem Danh Sách Hoa Lan

- Trang chủ hiển thị tất cả hoa lan dạng grid
- Mỗi card hiển thị: ảnh, tên, giá, phân loại, loại (tự nhiên/lai)
- Click vào "👁️ Xem" để xem chi tiết
- Nếu đã đăng nhập, bạn sẽ thấy thêm nút "✏️ Sửa" và "🗑️ Xóa"

### 3. Xem Chi Tiết

- Click vào "👁️ Xem" hoặc click vào ảnh
- Trang detail hiển thị đầy đủ thông tin orchid
- Nếu đã đăng nhập, click "✏️ Chỉnh sửa" để edit

### 4. Thêm Hoa Lan Mới

1. Đảm bảo đã đăng nhập
2. Click "Thêm Orchid" trên navigation bar
3. Điền form với các thông tin:
   - **Tên hoa lan** (bắt buộc)
   - **Giá** (bắt buộc, số dương)
   - **Phân loại** (bắt buộc)
   - **Link hình ảnh** (bắt buộc, phải là URL hợp lệ)
   - **Màu sắc** (tùy chọn)
   - **Xuất xứ** (tùy chọn)
   - **Loại** (Tự nhiên/Lai)
   - **Mô tả** (tùy chọn)
4. Click "Thêm mới"
5. Bạn sẽ được redirect về trang chủ

### 5. Chỉnh Sửa Hoa Lan

1. Từ trang chủ hoặc trang detail, click "✏️ Sửa"
2. Form sẽ được điền sẵn thông tin hiện tại
3. Chỉnh sửa các trường cần thiết
4. Click "Cập nhật"

### 6. Xóa Hoa Lan

1. Từ trang chủ, click "🗑️ Xóa" trên card
2. Xác nhận trong dialog
3. Orchid sẽ bị xóa khỏi danh sách

### 7. Đăng Xuất

- Click vào nút "Đăng xuất" trên navigation bar
- Bạn sẽ được logout và redirect về trang login

## 🔧 Sửa Lỗi Thường Gặp

### Lỗi: Google OAuth không hoạt động

**Nguyên nhân**: Google Client ID chưa được cấu hình hoặc không đúng

**Giải pháp**:
1. Kiểm tra Client ID trong `src/main.jsx`
2. Đảm bảo `http://localhost:5173` đã được thêm vào Authorized JavaScript origins
3. Thử xóa cache trình duyệt và reload

### Lỗi: API không trả về dữ liệu

**Nguyên nhân**: URL MockAPI không đúng hoặc API bị lỗi

**Giải pháp**:
1. Kiểm tra URL trong `src/api/orchidApi.js`
2. Truy cập URL trực tiếp trong trình duyệt để kiểm tra
3. Xem Console để xem error message cụ thể

### Lỗi: Form validation không hoạt động

**Nguyên nhân**: Formik hoặc Yup chưa được cài đặt đúng

**Giải pháp**:
```bash
npm install formik yup
```

## 📝 Ghi Chú Quan Trọng

1. **Protected Routes**: Các chức năng thêm, sửa, xóa chỉ hoạt động khi đã đăng nhập
2. **Form Validation**: Tất cả các trường bắt buộc phải điền đúng format mới submit được
3. **Image URL**: Phải là URL hợp lệ (bắt đầu bằng http:// hoặc https://)
4. **Redux Persist**: State không được persist, khi reload trang sẽ mất thông tin đăng nhập

## 🎨 Tùy Chỉnh

### Thay đổi màu chủ đạo

Sửa file CSS tương ứng, tìm các màu:
- Primary: `#667eea` (tím)
- Success: `#48bb78` (xanh lá)
- Danger: `#e53e3e` (đỏ)

### Thay đổi layout

Sửa file `src/components/Layout.jsx` và `src/styles/Layout.css`

## 🤝 Đóng Góp

Nếu bạn muốn đóng góp cho project:
1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Tác Giả

- Lab 6 - Fetch API Assignment
- React + Redux Toolkit + MockAPI.io

## 📞 Liên Hệ

Nếu có câu hỏi hoặc gặp vấn đề, vui lòng:
- Tạo issue trên GitHub
- Hoặc liên hệ qua email: orchidshop@example.com

---

Made with ❤️ and 🌸
