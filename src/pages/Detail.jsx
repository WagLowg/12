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

  const renderStars = (rating) => "".repeat(rating) + "".repeat(5 - rating);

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
          <p className="error-message"> {error || "Orchid không tồn tại"}</p>
          <button onClick={() => navigate("/")} className="btn-back"> Quay lại trang chủ</button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="detail-page">
        <button onClick={() => navigate("/")} className="btn-back-top"> Quay lại</button>

        <div className="detail-container">
          <div className="detail-image-section">
            <img src={orchid.image} alt={orchid.name} className="detail-image" />
          </div>

          <div className="detail-info-section">
            <h1 className="detail-title">{orchid.name}</h1>
            <div className="detail-meta">
              <span className="detail-category"> {orchid.category}</span>
              <span className="detail-price"> -Force{orchid.price}</span>
            </div>
            {orchid.color && <p className="detail-field"><strong> Màu sắc:</strong> {orchid.color}</p>}
            {orchid.origin && <p className="detail-field"><strong> Xuất xứ:</strong> {orchid.origin}</p>}
            {orchid.isNatural !== undefined && (
              <p className="detail-field">
                <strong>Loại:</strong> <span className={orchid.isNatural ? "text-natural" : "text-hybrid"}>
                  {orchid.isNatural ? " Tự nhiên" : " Lai"}
                </span>
              </p>
            )}
            <div className="detail-description">
              <h3> Mô tả</h3>
              <p>{orchid.description || "Chưa có mô tả"}</p>
            </div>
            {orchid.feedback && orchid.feedback.length > 0 && (
              <div className="rating-summary">
                <h3> Đánh giá trung bình</h3>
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
          <h2> Feedback & Đánh giá</h2>
          {isAuthenticated ? (
            isMember ? (
              <div className="feedback-form-container">
                {canSubmitFeedback && <h3> Gửi đánh giá của bạn</h3>}
                {isEditing && <h3> Chỉnh sửa đánh giá của bạn</h3>}
                {userFeedback && !isEditing && (
                  <div className="user-feedback-actions">
                    <p className="info-text"> Bạn đã gửi feedback cho orchid này</p>
                    <button onClick={() => setIsEditing(true)} className="btn-edit-feedback"> Chỉnh sửa</button>
                    <button onClick={handleDeleteFeedback} className="btn-delete-feedback"> Xóa</button>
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
                        {submitting ? "Đang gửi..." : (isEditing ? " Cập nhật" : " Gửi đánh giá")}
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
                <p> Bạn cần quyền member để gửi feedback.</p>
              </div>
            )
          ) : (
            <div className="info-message">
              <p>Vui lòng <button onClick={() => navigate("/login")} className="link-button">đăng nhập</button> để gửi feedback</p>
            </div>
          )}

          <div className="feedback-list">
            <h3> Tất cả đánh giá ({orchid.feedback?.length || 0})</h3>
            {orchid.feedback && orchid.feedback.length > 0 ? (
              <div className="feedback-items">
                {orchid.feedback.map((fb, index) => (
                  <div key={index} className="feedback-item">
                    <div className="feedback-header">
                      <span className="feedback-author"> {fb.author}</span>
                      <span className="feedback-rating">{renderStars(fb.rating)}</span>
                    </div>
                    <p className="feedback-comment">{fb.comment}</p>
                    <span className="feedback-date">
                       {new Date(fb.date).toLocaleDateString("vi-VN", {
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
