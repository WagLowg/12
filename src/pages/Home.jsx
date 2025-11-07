import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getOrchids as getOrchidsFromDB, searchOrchids, filterOrchidsByCategory, deleteOrchid as deleteOrchidFromDB, getCategories } from "../data/db";
import { selectIsAdmin, selectUserEmail } from "../store/authSlice";
import Layout from "../components/Layout";
import "../styles/Home.css";

/**
 * Trang Home - Hiển thị danh sách orchids với tìm kiếm và lọc
 * 
 * Chức năng:
 * - Lấy và hiển thị danh sách orchids
 * - Tìm kiếm theo tên
 * - Lọc theo danh mục
 * - Cho phép admin xem, chỉnh sửa, xóa
 * - Members và visitors chỉ xem
 */
export default function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // State
  const [orchids, setOrchids] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  
  // Lấy data từ Redux store
  const { isAuthenticated } = useSelector((state) => state.auth);
  const isAdmin = useSelector(selectIsAdmin);
  const userEmail = useSelector(selectUserEmail);


  /**
   * Fetch danh sách orchids và categories khi component mount
   */
  useEffect(() => {
    fetchData();
  }, []);

  /**
   * Lấy danh sách orchids và categories
   */
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [orchidsData, categoriesData] = await Promise.all([
        getOrchidsFromDB(),
        getCategories()
      ]);
      setOrchids(orchidsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message);
      console.error("Lỗi khi lấy dữ liệu:", err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Xử lý tìm kiếm
   */
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      fetchData();
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const results = await searchOrchids(searchQuery);
      setOrchids(results);
      setSelectedCategory(""); // Reset category filter
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Xử lý lọc theo category
   */
  const handleCategoryFilter = async (categoryName) => {
    setSelectedCategory(categoryName);
    setSearchQuery(""); // Reset search
    
    if (!categoryName) {
      fetchData();
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const results = await filterOrchidsByCategory(categoryName);
      setOrchids(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Xử lý xóa orchid (admin only)
   * @param {string} id - ID của orchid cần xóa
   * @param {string} name - Tên orchid để hiển thị confirm
   */
  const handleDelete = async (id, name) => {
    if (!isAdmin) {
      alert('Chỉ admin mới có quyền xóa!');
      return;
    }
    
    // Xác nhận trước khi xóa
    if (!window.confirm(`Bạn có chắc muốn xóa "${name}"?`)) {
      return;
    }

    try {
      await deleteOrchidFromDB(id, userEmail);
      setOrchids(orchids.filter(o => o.id !== id));
      alert('Xóa thành công!');
    } catch (error) {
      console.error('Lỗi khi xóa orchid:', error);
      alert(error.message || 'Xóa thất bại. Vui lòng thử lại!');
    }
  };

  /**
   * Chuyển đến trang chi tiết
   */
  const handleViewDetail = (id) => {
    navigate(`/detail/${id}`);
  };

  /**
   * Chuyển đến trang chỉnh sửa
   */
  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  return (
    <Layout>
      <div className="home-page">
        {/* Header */}
        <div className="page-header">
          <h1 className="page-title">🌸 Bộ Sưu Tập Hoa Lan</h1>
          <p className="page-subtitle">
            Khám phá những loài hoa lan đẹp và quý hiếm
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="search-filter-container">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="🔍 Tìm kiếm theo tên hoa lan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="btn-search">
              Tìm kiếm
            </button>
            {searchQuery && (
              <button 
                type="button" 
                onClick={() => {
                  setSearchQuery("");
                  fetchData();
                }}
                className="btn-clear"
              >
                ✕
              </button>
            )}
          </form>

          {/* Category Filter */}
          <div className="category-filter">
            <label htmlFor="category-select">Lọc theo danh mục:</label>
            <select
              id="category-select"
              value={selectedCategory}
              onChange={(e) => handleCategoryFilter(e.target.value)}
              className="category-select"
            >
              <option value="">Tất cả danh mục</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Results count */}
          {!loading && !error && (
            <div className="results-info">
              Tìm thấy <strong>{orchids.length}</strong> kết quả
              {searchQuery && ` cho "${searchQuery}"`}
              {selectedCategory && ` trong danh mục "${selectedCategory}"`}
            </div>
          )}
        </div>

        {/* Loading state */}
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Đang tải dữ liệu...</p>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="error-container">
            <p className="error-message">❌ Lỗi: {error}</p>
            <button onClick={fetchData} className="btn-retry">
              Thử lại
            </button>
          </div>
        )}

        {/* Orchid list */}
        {!loading && !error && (
          <>
            {orchids.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🌺</div>
                <h2>Không tìm thấy hoa lan nào</h2>
                <p>
                  {searchQuery || selectedCategory 
                    ? 'Thử thay đổi từ khóa tìm kiếm hoặc danh mục' 
                    : 'Hãy thêm hoa lan đầu tiên của bạn!'}
                </p>
                {isAdmin && !searchQuery && !selectedCategory && (
                  <button 
                    onClick={() => navigate('/create')} 
                    className="btn-add-first"
                  >
                    + Thêm hoa lan
                  </button>
                )}
              </div>
            ) : (
              <div className="orchid-grid">
                {orchids.map((orchid) => (
                  <div key={orchid.id} className="orchid-card">
                    {/* Hình ảnh */}
                    <div className="orchid-image-container">
                      <img 
                        src={orchid.image || 'https://via.placeholder.com/300x200?text=No+Image'} 
                        alt={orchid.name}
                        className="orchid-image"
                        onClick={() => handleViewDetail(orchid.id)}
                      />
                      {/* Feedback count badge */}
                      {orchid.feedback && orchid.feedback.length > 0 && (
                        <span className="feedback-badge">
                          💬 {orchid.feedback.length}
                        </span>
                      )}
                    </div>

                    {/* Thông tin */}
                    <div className="orchid-info">
                      <h3 className="orchid-name">{orchid.name}</h3>
                      <p className="orchid-category">📂 {orchid.category || 'Phân loại'}</p>
                      <p className="orchid-price">💰 ${orchid.price}</p>
                      
                      {orchid.isNatural !== undefined && (
                        <span className={`badge ${orchid.isNatural ? 'badge-natural' : 'badge-hybrid'}`}>
                          {orchid.isNatural ? '🌿 Tự nhiên' : '🧬 Lai'}
                        </span>
                      )}

                      {/* Average rating */}
                      {orchid.feedback && orchid.feedback.length > 0 && (
                        <div className="average-rating">
                          ⭐ {(orchid.feedback.reduce((sum, f) => sum + f.rating, 0) / orchid.feedback.length).toFixed(1)}
                          <span className="rating-count">({orchid.feedback.length})</span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="orchid-actions">
                      <button 
                        onClick={() => handleViewDetail(orchid.id)}
                        className="btn-action btn-view"
                      >
                        👁️ Xem
                      </button>
                      
                      {isAdmin && (
                        <>
                          <button 
                            onClick={() => handleEdit(orchid.id)}
                            className="btn-action btn-edit"
                          >
                            ✏️ Sửa
                          </button>
                          <button 
                            onClick={() => handleDelete(orchid.id, orchid.name)}
                            className="btn-action btn-delete"
                          >
                            🗑️ Xóa
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}
