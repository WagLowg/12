# ⚡ Quick Reference - Orchid Shop

## 🔧 Cấu Hình Nhanh

### 1. MockAPI URL
```javascript
// File: src/api/orchidApi.js
const API_URL = "YOUR_MOCKAPI_URL_HERE";
```

### 2. Google Client ID
```javascript
// File: src/main.jsx
const GOOGLE_CLIENT_ID = "YOUR_CLIENT_ID.apps.googleusercontent.com";
```

---

## 🚀 Commands

```bash
# Cài đặt
npm install

# Chạy dev
npm run dev

# Build production
npm run build

# Preview production
npm run preview
```

---

## 📂 File Structure Quick

```
src/
├── api/orchidApi.js          # API calls
├── components/Layout.jsx     # Navigation
├── pages/                    # All pages
│   ├── Home.jsx             # List
│   ├── Detail.jsx           # Detail
│   ├── Login.jsx            # Login
│   ├── CreateOrEdit.jsx     # Form
│   ├── About.jsx            # About
│   └── Contact.jsx          # Contact
├── store/                    # Redux
│   ├── store.js
│   ├── authSlice.js
│   └── orchidSlice.js
└── styles/                   # CSS
```

---

## 🔑 Key Features

### CRUD
- **Create**: `/create` - Form với validation
- **Read**: `/` và `/detail/:id`
- **Update**: `/edit/:id` - Pre-filled form
- **Delete**: Button ở Home page

### Auth
- **Login**: `/login` - Google OAuth
- **Protected**: Create, Edit, Delete chỉ khi logged in
- **Logout**: Button trên nav

---

## 🎨 Styling Colors

```css
--primary: #667eea;      /* Purple */
--success: #48bb78;      /* Green */
--danger: #e53e3e;       /* Red */
--gray-50: #f7fafc;      /* Light gray */
--gray-700: #2d3748;     /* Dark gray */
```

---

## 🔍 Debugging

### Browser DevTools (F12)
- **Console**: Xem errors và logs
- **Network**: Check API calls
- **Application**: Check localStorage

### Redux DevTools
- Install extension
- View state changes
- Time travel debugging

---

## 📝 Common Tasks

### Thêm Field Mới cho Orchid

1. **Update API schema** (MockAPI dashboard)
2. **Update orchidSchema** (`CreateOrEdit.jsx`):
```javascript
newField: Yup.string().required('Required')
```
3. **Add to initialValues**:
```javascript
initialValues: {
  ...
  newField: '',
}
```
4. **Add field to form**:
```jsx
<Field name="newField" ... />
```

### Thay Đổi Theme Colors

1. Update `src/index.css` (CSS variables)
2. Update component CSS files
3. Update gradient trong Layout

### Thêm Route Mới

1. **Create page component**: `src/pages/NewPage.jsx`
2. **Add route** (`src/main.jsx`):
```jsx
<Route path="/new" element={<NewPage />} />
```
3. **Add nav link** (`Layout.jsx`):
```jsx
<Link to="/new">New Page</Link>
```

---

## 🐛 Quick Fixes

### Google Login Không Hoạt Động
```
1. Check Client ID
2. Check Authorized JavaScript origins
3. Clear browser cache
4. Try incognito mode
```

### API Error
```
1. Check MockAPI URL
2. Test URL in browser
3. Check Console errors
4. Verify API is accessible
```

### Port Already in Use
```bash
# Kill process on port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID [PID_NUMBER] /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

---

## 📚 Learning Resources

### React
- [React Docs](https://react.dev/)
- [React Hooks](https://react.dev/reference/react)

### Redux Toolkit
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [Redux Fundamentals](https://redux.js.org/tutorials/fundamentals/part-1-overview)

### Formik & Yup
- [Formik Docs](https://formik.org/docs/overview)
- [Yup Docs](https://github.com/jquense/yup)

### React Router
- [React Router Docs](https://reactrouter.com/)

---

## 💡 Tips

1. **Always check Console first** khi gặp lỗi
2. **Use Redux DevTools** để debug state
3. **Test API trực tiếp** trong browser
4. **Read error messages** carefully
5. **Git commit thường xuyên**
6. **Comment code** khi thêm features mới

---

## 📞 Help

### Khi Gặp Vấn Đề

1. ✅ Check SETUP_GUIDE.md
2. ✅ Check Console (F12)
3. ✅ Check Network tab
4. ✅ Read error messages
5. ✅ Google the error
6. ✅ Ask for help với error message cụ thể

---

## ✨ Best Practices

### Code
- Write clean, readable code
- Add comments cho logic phức tạp
- Use meaningful variable names
- Follow existing patterns

### Git
- Commit với clear messages
- Commit frequently
- Don't commit node_modules
- Use .gitignore

### Testing
- Test trên nhiều browsers
- Test responsive (mobile, tablet)
- Test all CRUD operations
- Test validation

---

Made with ❤️ - Happy Coding! 🚀

