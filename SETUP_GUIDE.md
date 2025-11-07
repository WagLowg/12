# 🚀 Hướng Dẫn Setup Chi Tiết - Orchid Shop

Hướng dẫn từng bước để cài đặt và chạy ứng dụng Orchid Shop.

## 📋 Danh Sách Kiểm Tra Trước Khi Bắt Đầu

- [ ] Đã cài đặt Node.js (v16 trở lên)
- [ ] Đã cài đặt npm hoặc yarn
- [ ] Có tài khoản Google để test đăng nhập
- [ ] Có kết nối Internet

## 🔧 Bước 1: Setup MockAPI.io

### 1.1. Tạo Tài Khoản

1. Truy cập [https://mockapi.io/](https://mockapi.io/)
2. Click "Sign Up" (có thể đăng ký bằng GitHub)
3. Xác nhận email (nếu cần)

### 1.2. Tạo Project

1. Sau khi đăng nhập, click "+ New Project"
2. Nhập tên project: `orchid-shop`
3. Click "Create"

### 1.3. Tạo Resource

1. Click vào project vừa tạo
2. Click "+ New Resource"
3. Nhập tên: `orchids`
4. Chọn "Create from Endpoint"
5. API endpoint sẽ có dạng: `https://[project-id].mockapi.io/api/v1/orchids`

### 1.4. Thêm Dữ Liệu Mẫu (Optional)

Bạn có thể thêm dữ liệu mẫu bằng cách:
- Click vào "orchids" resource
- Click "Generate Data" để tự động tạo data
- Hoặc click "+" để thêm thủ công

**Cấu trúc dữ liệu mẫu:**

```json
{
  "id": "1",
  "name": "Lan Hồ Điệp Trắng",
  "price": 29.99,
  "category": "Phalaenopsis",
  "image": "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
  "color": "Trắng",
  "origin": "Việt Nam",
  "description": "Lan hồ điệp trắng thuần khiết, rất đẹp",
  "isNatural": true
}
```

### 1.5. Copy API URL

- Copy URL từ MockAPI (dạng: `https://[id].mockapi.io/api/v1/orchids`)
- Lưu lại để dùng ở bước sau

## 🔐 Bước 2: Setup Google OAuth

### 2.1. Truy Cập Google Cloud Console

1. Mở [https://console.cloud.google.com/](https://console.cloud.google.com/)
2. Đăng nhập bằng tài khoản Google

### 2.2. Tạo Project (Nếu Chưa Có)

1. Click vào dropdown project ở góc trên bên trái
2. Click "New Project"
3. Nhập tên: `Orchid Shop`
4. Click "Create"
5. Đợi project được tạo và chọn project vừa tạo

### 2.3. Bật Google+ API

1. Ở sidebar, chọn "APIs & Services" > "Library"
2. Tìm "Google+ API"
3. Click vào và click "Enable"

### 2.4. Tạo OAuth Consent Screen

1. Ở sidebar, chọn "OAuth consent screen"
2. Chọn "External" và click "Create"
3. Điền thông tin:
   - **App name**: Orchid Shop
   - **User support email**: Email của bạn
   - **Developer contact information**: Email của bạn
4. Click "Save and Continue"
5. Ở phần "Scopes", click "Save and Continue" (không cần thêm scope)
6. Ở phần "Test users", thêm email của bạn
7. Click "Save and Continue"

### 2.5. Tạo OAuth Client ID

1. Ở sidebar, chọn "Credentials"
2. Click "Create Credentials" > "OAuth client ID"
3. Chọn "Application type": Web application
4. Nhập tên: `Orchid Shop Web Client`
5. Ở "Authorized JavaScript origins", click "Add URI" và thêm:
   ```
   http://localhost:5173
   ```
6. Click "Create"
7. **QUAN TRỌNG**: Copy "Client ID" (dạng: `xxxxx.apps.googleusercontent.com`)
8. Click "OK"

### 2.6. Lưu Client ID

- Lưu Client ID vào notepad hoặc file text
- Bạn sẽ cần nó ở bước tiếp theo

## 💻 Bước 3: Setup Code

### 3.1. Clone/Download Project

Nếu bạn đã có code:
```bash
cd orchid-lab6
```

### 3.2. Cài Đặt Dependencies

```bash
npm install
```

Đợi cho đến khi tất cả packages được cài đặt.

### 3.3. Cấu Hình API URL

1. Mở file `src/api/orchidApi.js`
2. Tìm dòng:
   ```javascript
   const API_URL = "https://6903d64fd0f10a340b25dd61.mockapi.io/api/v1/orchids";
   ```
3. Thay thế bằng URL MockAPI của bạn (từ Bước 1.5)

### 3.4. Cấu Hình Google Client ID

1. Mở file `src/main.jsx`
2. Tìm dòng:
   ```javascript
   const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";
   ```
3. Thay thế bằng Client ID của bạn (từ Bước 2.6)

**Ví dụ:**
```javascript
const GOOGLE_CLIENT_ID = "123456789-abc123def456.apps.googleusercontent.com";
```

## 🏃 Bước 4: Chạy Ứng Dụng

### 4.1. Start Development Server

```bash
npm run dev
```

### 4.2. Mở Trình Duyệt

1. Mở trình duyệt
2. Truy cập: `http://localhost:5173`
3. Bạn sẽ thấy trang chủ của Orchid Shop

## ✅ Bước 5: Test Các Chức Năng

### 5.1. Test Xem Danh Sách (Không Cần Login)

1. Ở trang chủ, bạn sẽ thấy danh sách orchids (nếu đã có data)
2. Click vào nút "👁️ Xem" để xem chi tiết
3. Click "Giới thiệu" và "Liên hệ" để test các trang khác

### 5.2. Test Đăng Nhập Google

1. Click "Đăng nhập" trên navigation
2. Click nút "Sign in with Google"
3. Chọn tài khoản Google (phải là email đã thêm ở Test users)
4. Sau khi đăng nhập thành công, bạn sẽ được redirect về trang chủ
5. Kiểm tra: Avatar và tên của bạn xuất hiện trên navigation

### 5.3. Test Thêm Orchid

1. Đảm bảo đã đăng nhập
2. Click "Thêm Orchid" trên navigation
3. Điền form:
   - **Tên**: Lan Dendrobium
   - **Giá**: 35.50
   - **Phân loại**: Dendrobium
   - **Link ảnh**: https://images.unsplash.com/photo-1490750967868-88aa4486c946
   - **Màu sắc**: Vàng
   - **Xuất xứ**: Thái Lan
   - **Mô tả**: Lan dendrobium vàng rực rỡ
   - **Loại**: Chọn "Tự nhiên" hoặc "Lai"
4. Click "Thêm mới"
5. Kiểm tra: Orchid mới xuất hiện ở trang chủ

### 5.4. Test Validation

1. Thử thêm orchid với các trường bỏ trống
2. Thử nhập giá âm hoặc 0
3. Thử nhập URL không hợp lệ cho ảnh
4. Kiểm tra: Các lỗi validation hiển thị đúng

### 5.5. Test Chỉnh Sửa

1. Ở trang chủ, click "✏️ Sửa" trên một orchid
2. Form sẽ được điền sẵn dữ liệu
3. Thay đổi một vài trường
4. Click "Cập nhật"
5. Kiểm tra: Dữ liệu được cập nhật ở trang chủ

### 5.6. Test Xóa

1. Ở trang chủ, click "🗑️ Xóa" trên một orchid
2. Xác nhận trong dialog
3. Kiểm tra: Orchid bị xóa khỏi danh sách

### 5.7. Test Đăng Xuất

1. Click "Đăng xuất"
2. Kiểm tra: 
   - Bạn được redirect về trang login
   - Các nút CRUD không còn hiển thị

## 🐛 Troubleshooting

### Vấn Đề 1: Google Login Không Hoạt Động

**Triệu chứng**: Click "Sign in with Google" không có gì xảy ra hoặc báo lỗi

**Giải pháp**:
1. Kiểm tra Client ID đã đúng chưa
2. Kiểm tra đã thêm `http://localhost:5173` vào Authorized JavaScript origins
3. Xóa cache trình duyệt (Ctrl + Shift + Delete)
4. Thử trình duyệt khác (Chrome recommended)
5. Kiểm tra Console (F12) xem có error gì

### Vấn Đề 2: API Không Trả Về Data

**Triệu chứng**: Trang chủ hiển thị "Chưa có hoa lan nào"

**Giải pháp**:
1. Kiểm tra API URL trong `src/api/orchidApi.js`
2. Truy cập trực tiếp URL trong trình duyệt
3. Kiểm tra MockAPI dashboard xem có data không
4. Xem Console (F12) để xem error message
5. Thử add dữ liệu trực tiếp từ MockAPI dashboard

### Vấn Đề 3: Port 5173 Đã Được Sử Dụng

**Triệu chứng**: Lỗi "Port 5173 is already in use"

**Giải pháp**:
1. Tắt ứng dụng đang chạy ở port 5173
2. Hoặc đổi port trong `vite.config.js`:
   ```javascript
   export default defineConfig({
     server: {
       port: 3000
     }
   })
   ```
3. Nhớ cập nhật lại Authorized JavaScript origins trong Google Console

### Vấn Đề 4: npm install Bị Lỗi

**Giải pháp**:
```bash
# Xóa node_modules và package-lock.json
rm -rf node_modules package-lock.json

# Cài lại
npm install
```

Hoặc thử với yarn:
```bash
npm install -g yarn
yarn install
```

### Vấn Đề 5: Ảnh Không Hiển Thị

**Giải pháp**:
1. Đảm bảo URL ảnh hợp lệ và accessible
2. Thử các URL ảnh mẫu:
   - https://images.unsplash.com/photo-1490750967868-88aa4486c946
   - https://images.unsplash.com/photo-1502082553048-f009c37129b9
   - https://picsum.photos/400/300

## 📞 Cần Hỗ Trợ?

Nếu gặp vấn đề:
1. Đọc kỹ lại hướng dẫn
2. Kiểm tra Console trong DevTools (F12)
3. Google search error message
4. Hỏi giảng viên/bạn bè

## ✨ Tips & Best Practices

1. **Sử dụng Chrome DevTools**: Press F12 để debug
2. **Kiểm tra Network Tab**: Xem API calls có thành công không
3. **Đọc Console**: Mọi error đều được log ở đây
4. **Redux DevTools**: Cài extension để xem Redux state
5. **Git**: Commit thường xuyên để có thể rollback khi cần

## 🎉 Hoàn Thành!

Chúc mừng! Bạn đã setup thành công Orchid Shop. Giờ bạn có thể:
- ✅ Xem danh sách orchids
- ✅ Đăng nhập bằng Google
- ✅ Thêm orchid mới
- ✅ Chỉnh sửa orchid
- ✅ Xóa orchid
- ✅ Form validation hoạt động

Hãy khám phá và customize ứng dụng theo ý muốn của bạn! 🌸

