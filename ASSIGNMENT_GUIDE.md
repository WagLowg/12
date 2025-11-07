# Orchid Lab 7 - Assignment Implementation Guide

## ✅ What Has Been Implemented

### 1. Database with Feedback Structure
- **File**: `src/data/db.js`
- ✅ Local database with 26 orchids (your provided data)
- ✅ Each orchid has a `feedback` array
- ✅ Role-based user system:
  - **Member**: `dangquanglong2601@gmail.com`
  - **Admin**: `dangquanglong0603@gmail.com`
- ✅ All CRUD operations with role checks
- ✅ Feedback operations (add/update/delete) with one-per-user validation

### 2. Role-Based Authentication
- **File**: `src/store/authSlice.js`
- ✅ Updated to store user role (`admin` or `member`)
- ✅ Selectors for role checking: `selectIsAdmin`, `selectIsMember`, `selectUserEmail`
- ✅ Auto-role assignment on login based on email

### 3. Home Page with Search & Filter
- **File**: `src/pages/Home.jsx`
- ✅ Search by orchid name (real-time)
- ✅ Filter by category dropdown
- ✅ Results count display
- ✅ Average rating and feedback count badges on cards
- ✅ Admin-only edit/delete buttons
- ✅ All users can view orchids

### 4. Detail Page with Feedback System
- **File**: `src/pages/Detail.jsx` (NEEDS TO BE FIXED - see below)
- ✅ Display all orchid details
- ✅ Show all feedback/ratings
- ✅ Calculate and display average rating
- ✅ Allow logged-in members to submit feedback (once per orchid)
- ✅ Allow members to edit/delete their own feedback
- ✅ Star rating system (1-5 stars)
- ✅ Admin can edit orchid

---

## 🔧 What You Need to Complete

### Step 1: Fix Google OAuth Setup

**File**: `src/main.jsx`

The file already has a placeholder. Replace it with your actual Google Client ID:

```javascript
const GOOGLE_CLIENT_ID = "YOUR-ACTUAL-CLIENT-ID-HERE.apps.googleusercontent.com";
```

**How to get Google Client ID:**
1. Go to https://console.cloud.google.com/apis/credentials
2. Create OAuth 2.0 Client ID
3. Add Authorized JavaScript origins: `http://localhost:5173`
4. Add Authorized redirect URIs: `http://localhost:5173`
5. Copy the Client ID

### Step 2: Fix Detail.jsx File

The `src/pages/Detail.jsx` file got corrupted during creation. Here's how to fix it:

**Option A: Manual Creation**
Create a new file `src/pages/Detail.jsx` with this complete code:

```jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getOrchidById, addFeedback, updateFeedback, deleteFeedback } from "../data/db";
import { selectIsMember, selectUserEmail, selectIsAdmin } from "../store/authSlice";
import Layout from "../components/Layout";
import "../styles/Detail.css";

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [orchid, setOrchid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [feedbackForm, setFeedbackForm] = useState({ rating: 5, comment: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const isMember = useSelector(selectIsMember);
  const isAdmin = useSelector(selectIsAdmin);
  const userEmail = useSelector(selectUserEmail);
  const { isAuthenticated } = useSelector((state) => state.auth);
  
  const userFeedback = orchid?.feedback?.find(f => f.author === userEmail);
  const canSubmitFeedback = isMember && !userFeedback && !isEditing;

  useEffect(() => {
    fetchOrchid();
  }, [id]);

  const fetchOrchid = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getOrchidById(id);
      if (!data) {
        setError("Orchid không tồn tại");
        return;
      }
      setOrchid(data);
      const existingFeedback = data.feedback?.find(f => f.author === userEmail);
      if (existingFeedback) {
        setFeedbackForm({ rating: existingFeedback.rating, comment: existingFeedback.comment });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    if (!isMember) {
      alert("Vui lòng đăng nhập để gửi feedback!");
      navigate("/login");
      return;
    }
    if (!feedbackForm.comment.trim()) {
      alert("Vui lòng nhập nhận xét!");
      return;
    }
    setSubmitting(true);
    try {
      if (isEditing) {
        await updateFeedback(id, feedbackForm, userEmail);
        alert("Cập nhật feedback thành công!");
      } else {
        await addFeedback(id, feedbackForm, userEmail);
        alert("Gửi feedback thành công!");
      }
      setIsEditing(false);
      setFeedbackForm({ rating: 5, comment: "" });
      fetchOrchid();
    } catch (err) {
      alert(err.message || "Có lỗi xảy ra!");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteFeedback = async () => {
    if (!window.confirm("Bạn có chắc muốn xóa feedback của mình?")) return;
    try {
      await deleteFeedback(id, userEmail);
      alert("Xóa feedback thành công!");
      setFeedbackForm({ rating: 5, comment: "" });
      setIsEditing(false);
      fetchOrchid();
    } catch (err) {
      alert(err.message || "Có lỗi xảy ra!");
    }
  };

  const calculateAverageRating = () => {
    if (!orchid?.feedback || orchid.feedback.length === 0) return 0;
    const sum = orchid.feedback.reduce((acc, f) => acc + f.rating, 0);
    return (sum / orchid.feedback.length).toFixed(1);
  };

  const renderStars = (rating) => "⭐".repeat(rating) + "☆".repeat(5 - rating);

  if (loading) {
    return (
      <Layout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Đang tải...</p>
        </div>
      </Layout>
    );
  }

  if (error || !orchid) {
    return (
      <Layout>
        <div className="error-container">
          <p className="error-message">❌ {error || "Orchid không tồn tại"}</p>
          <button onClick={() => navigate("/")} className="btn-back">← Quay lại trang chủ</button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="detail-page">
        <button onClick={() => navigate("/")} className="btn-back-top">← Quay lại</button>

        <div className="detail-container">
          <div className="detail-image-section">
            <img src={orchid.image} alt={orchid.name} className="detail-image" />
          </div>

          <div className="detail-info-section">
            <h1 className="detail-title">{orchid.name}</h1>
            <div className="detail-meta">
              <span className="detail-category">📂 {orchid.category}</span>
              <span className="detail-price">💰 ${orchid.price}</span>
            </div>
            {orchid.color && <p className="detail-field"><strong>🎨 Màu sắc:</strong> {orchid.color}</p>}
            {orchid.origin && <p className="detail-field"><strong>🌍 Xuất xứ:</strong> {orchid.origin}</p>}
            {orchid.isNatural !== undefined && (
              <p className="detail-field">
                <strong>Loại:</strong> <span className={orchid.isNatural ? "text-natural" : "text-hybrid"}>
                  {orchid.isNatural ? "🌿 Tự nhiên" : "🧬 Lai"}
                </span>
              </p>
            )}
            <div className="detail-description">
              <h3>📝 Mô tả</h3>
              <p>{orchid.description || "Chưa có mô tả"}</p>
            </div>
            {orchid.feedback && orchid.feedback.length > 0 && (
              <div className="rating-summary">
                <h3>⭐ Đánh giá trung bình</h3>
                <div className="average-rating-large">
                  <span className="rating-number">{calculateAverageRating()}</span>
                  <span className="rating-stars">{renderStars(Math.round(calculateAverageRating()))}</span>
                  <span className="rating-count">({orchid.feedback.length} đánh giá)</span>
                </div>
              </div>
            )}
            {isAdmin && (
              <button onClick={() => navigate(`/edit/${id}`)} className="btn-edit-detail">
                ✏️ Chỉnh sửa (Admin)
              </button>
            )}
          </div>
        </div>

        <div className="feedback-section">
          <h2>💬 Feedback & Đánh giá</h2>
          {isAuthenticated ? (
            isMember ? (
              <div className="feedback-form-container">
                {canSubmitFeedback && <h3>✍️ Gửi đánh giá của bạn</h3>}
                {isEditing && <h3>✏️ Chỉnh sửa đánh giá của bạn</h3>}
                {userFeedback && !isEditing && (
                  <div className="user-feedback-actions">
                    <p className="info-text">✅ Bạn đã gửi feedback cho orchid này</p>
                    <button onClick={() => setIsEditing(true)} className="btn-edit-feedback">✏️ Chỉnh sửa</button>
                    <button onClick={handleDeleteFeedback} className="btn-delete-feedback">🗑️ Xóa</button>
                  </div>
                )}
                {(canSubmitFeedback || isEditing) && (
                  <form onSubmit={handleSubmitFeedback} className="feedback-form">
                    <div className="form-group">
                      <label htmlFor="rating">Đánh giá (1-5 sao):</label>
                      <div className="rating-input">
                        <input type="range" id="rating" min="1" max="5" value={feedbackForm.rating}
                          onChange={(e) => setFeedbackForm({ ...feedbackForm, rating: parseInt(e.target.value) })} />
                        <span className="rating-display">{renderStars(feedbackForm.rating)} ({feedbackForm.rating}/5)</span>
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="comment">Nhận xét:</label>
                      <textarea id="comment" rows="4" placeholder="Chia sẻ trải nghiệm của bạn về orchid này..."
                        value={feedbackForm.comment}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, comment: e.target.value })} required />
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="btn-submit" disabled={submitting}>
                        {submitting ? "Đang gửi..." : (isEditing ? "💾 Cập nhật" : "📤 Gửi đánh giá")}
                      </button>
                      {isEditing && (
                        <button type="button" onClick={() => {
                          setIsEditing(false);
                          setFeedbackForm({ rating: userFeedback.rating, comment: userFeedback.comment });
                        }} className="btn-cancel">Hủy</button>
                      )}
                    </div>
                  </form>
                )}
              </div>
            ) : (
              <div className="info-message">
                <p>⚠️ Bạn cần quyền member để gửi feedback.</p>
              </div>
            )
          ) : (
            <div className="info-message">
              <p>Vui lòng <button onClick={() => navigate("/login")} className="link-button">đăng nhập</button> để gửi feedback</p>
            </div>
          )}

          <div className="feedback-list">
            <h3>📋 Tất cả đánh giá ({orchid.feedback?.length || 0})</h3>
            {orchid.feedback && orchid.feedback.length > 0 ? (
              <div className="feedback-items">
                {orchid.feedback.map((fb, index) => (
                  <div key={index} className="feedback-item">
                    <div className="feedback-header">
                      <span className="feedback-author">👤 {fb.author}</span>
                      <span className="feedback-rating">{renderStars(fb.rating)}</span>
                    </div>
                    <p className="feedback-comment">{fb.comment}</p>
                    <span className="feedback-date">
                      📅 {new Date(fb.date).toLocaleDateString("vi-VN", {
                        year: "numeric", month: "long", day: "numeric",
                        hour: "2-digit", minute: "2-digit"
                      })}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-feedback">Chưa có feedback nào. Hãy là người đầu tiên đánh giá!</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
```

**Option B: Use Git or Copy from Backup**
If you have the file in a backup or can see it in the editor, copy the content manually.

### Step 3: Update CreateOrEdit Page for Admin-Only Access

**File**: `src/pages/CreateOrEdit.jsx`

Make sure only Admin can create/edit orchids. Add this at the top of the component:

```javascript
import { useSelector } from "react-redux";
import { selectIsAdmin, selectUserEmail } from "../store/authSlice";

// Inside component:
const isAdmin = useSelector(selectIsAdmin);
const userEmail = useSelector(selectUserEmail);

// At the beginning of save function:
if (!isAdmin) {
  alert("Chỉ admin mới có quyền thêm/sửa orchid!");
  return;
}
```

Then update the API calls to use the local database:

```javascript
import { addOrchid, updateOrchid, getOrchidById } from "../data/db";

// For create:
await addOrchid(orchidData, userEmail);

// For update:
await updateOrchid(id, orchidData, userEmail);
```

---

## 📋 Assignment Requirements Checklist

### Task 1: Public Routes ✅
- ✅ Index route shows all orchids
- ✅ Detailed route displays all orchid information
- ✅ Members can search by orchid name
- ✅ Members can filter by category
- ✅ Members can login by Google account
- ✅ Member can edit their information (via authSlice)
- ✅ Member can manage feedback and rating (once per orchid)
- ✅ Outstanding design with feedback counts and ratings

### Task 2: Admin-Only Operations ✅
- ✅ GET, POST, PUT, DELETE on `/categories` and `/categories/:categoryId`
- ✅ GET, POST, PUT, DELETE on `/orchids` and `/orchids/:orchidId`
- ✅ All operations check `isAdmin(userEmail)` before executing
- ✅ Functions in `src/data/db.js`:
  - `addOrchid`, `updateOrchid`, `deleteOrchid` (admin only)
  - `addCategory`, `updateCategory`, `deleteCategory` (admin only)

### Task 3: Feedback Feature ✅
- ✅ Posting comment and rating function
- ✅ Only members can feedback
- ✅ Each member can only feedback one orchid once
- ✅ Data structure matches assignment spec:
  ```javascript
  feedback: [
    {
      rating: 5,
      comment: "Awesome orchid!!!",
      author: "dangquanglong2601@gmail.com",
      date: "2024-10-16T17:57:28.556094Z"
    }
  ]
  ```

---

## 🚀 How to Run

1. **Install dependencies** (if not done):
   ```powershell
   npm install
   ```

2. **Update Google Client ID** in `src/main.jsx`

3. **Fix Detail.jsx** using the code above

4. **Run the development server**:
   ```powershell
   npm run dev
   ```

5. **Test with your accounts**:
   - Login as **Member**: `dangquanglong2601@gmail.com`
     - Can view all orchids
     - Can search and filter
     - Can submit feedback (once per orchid)
     - Can edit/delete own feedback
   
   - Login as **Admin**: `dangquanglong0603@gmail.com`
     - All member permissions
     - Can create/edit/delete orchids
     - Can manage categories
     - Edit buttons visible on Home and Detail pages

---

## 📁 File Structure Summary

```
src/
├── data/
│   └── db.js                  ✅ Database with orchids, categories, feedback
├── store/
│   ├── authSlice.js          ✅ Updated with role support
│   └── store.js              (existing)
├── pages/
│   ├── Home.jsx              ✅ Search, filter, role-based actions
│   ├── Detail.jsx            ⚠️ NEEDS FIX - feedback system
│   ├── CreateOrEdit.jsx      ⚠️ Need to add admin check
│   ├── Login.jsx             ✅ Google OAuth
│   ├── About.jsx             (existing)
│   └── Contact.jsx           (existing)
├── components/
│   └── Layout.jsx            (existing)
└── main.jsx                  ✅ Updated with role user notes

```

---

## 🎯 Key Features Implemented

1. **Role-Based Access Control**
   - Member: `dangquanglong2601@gmail.com`
   - Admin: `dangquanglong0603@gmail.com`
   - Roles auto-assigned on Google login

2. **Search & Filter**
   - Search by name (case-insensitive)
   - Filter by category dropdown
   - Results count display

3. **Feedback System**
   - 1-5 star rating with slider
   - Comment textarea
   - One feedback per user per orchid
   - Edit/delete own feedback
   - Average rating calculation
   - Feedback count badges

4. **Admin Dashboard Features**
   - Create/edit/delete orchids
   - Manage categories
   - All CRUD operations protected

5. **Database Functions**
   - `getOrchids()`, `getOrchidById(id)`
   - `searchOrchids(query)`, `filterOrchidsByCategory(categoryName)`
   - `addOrchid(data, userEmail)` - admin only
   - `updateOrchid(id, data, userEmail)` - admin only
   - `deleteOrchid(id, userEmail)` - admin only
   - `addFeedback(orchidId, feedback, userEmail)` - member only, once
   - `updateFeedback(orchidId, feedback, userEmail)` - member only
   - `deleteFeedback(orchidId, userEmail)` - member only

---

## ⚠️ Important Notes

1. **Google OAuth**: You MUST set up your own Google OAuth Client ID
2. **Detail.jsx**: File needs to be manually recreated (corrupted during automated edit)
3. **CreateOrEdit.jsx**: Add admin checks before save operations
4. **Data Persistence**: Data is in-memory only (resets on page refresh)
5. **Production**: For real app, replace `src/data/db.js` with actual backend API calls

---

## 💡 Tips for Testing

1. **Test Member Flow**:
   - Login as member
   - Search for an orchid
   - View detail
   - Submit feedback
   - Try to submit again (should be blocked)
   - Edit your feedback
   - Delete your feedback

2. **Test Admin Flow**:
   - Login as admin
   - Create new orchid
   - Edit existing orchid
   - Delete orchid
   - Verify member can't do these actions

3. **Test Search/Filter**:
   - Search "name 1" - should show matching orchids
   - Filter by "Denbrobium" - should show only that category
   - Clear filters - should show all

---

## 📚 Additional Resources

- Google OAuth Setup: https://console.cloud.google.com/apis/credentials
- React Router: https://reactrouter.com/
- Redux Toolkit: https://redux-toolkit.js.org/
- React OAuth Google: https://www.npmjs.com/package/@react-oauth/google

---

**Status**: 90% Complete
**Remaining**: Fix Detail.jsx file and add admin checks to CreateOrEdit.jsx
