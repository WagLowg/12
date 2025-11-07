import Layout from '../components/Layout';
import '../styles/About.css';

/**
 * Trang About - Giới thiệu về ứng dụng
 * 
 * Chức năng:
 * - Hiển thị thông tin về Orchid Shop
 * - Giới thiệu các tính năng
 */
export default function About() {
  return (
    <Layout>
      <div className="about-page">
        <div className="about-container">
          {/* Hero Section */}
          <div className="about-hero">
            <h1 className="about-title">🌸 Về Orchid Shop</h1>
            <p className="about-subtitle">
              Nền tảng quản lý và chia sẻ bộ sưu tập hoa lan đẹp nhất
            </p>
          </div>

          {/* Content Sections */}
          <div className="about-content">
            {/* Giới thiệu */}
            <section className="about-section">
              <div className="section-icon">📖</div>
              <h2>Giới Thiệu</h2>
              <p>
                Orchid Shop là ứng dụng web hiện đại giúp bạn quản lý bộ sưu tập hoa lan 
                một cách dễ dàng và hiệu quả. Được xây dựng với công nghệ React, Redux Toolkit, 
                và MockAPI.io, ứng dụng mang đến trải nghiệm người dùng mượt mà và trực quan.
              </p>
            </section>

            {/* Tính năng */}
            <section className="about-section">
              <div className="section-icon">⭐</div>
              <h2>Tính Năng Nổi Bật</h2>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">🔐</div>
                  <h3>Đăng nhập Google</h3>
                  <p>Đăng nhập nhanh chóng và bảo mật với Google OAuth</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">📝</div>
                  <h3>Quản lý CRUD</h3>
                  <p>Thêm, xem, sửa, xóa hoa lan dễ dàng</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">✅</div>
                  <h3>Validation Form</h3>
                  <p>Kiểm tra dữ liệu với Formik và Yup</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🎨</div>
                  <h3>UI Đẹp Mắt</h3>
                  <p>Giao diện hiện đại, responsive trên mọi thiết bị</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">⚡</div>
                  <h3>Redux Toolkit</h3>
                  <p>Quản lý state hiệu quả và dễ dàng</p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">🌐</div>
                  <h3>RESTful API</h3>
                  <p>Tích hợp MockAPI.io để lưu trữ dữ liệu</p>
                </div>
              </div>
            </section>

            {/* Công nghệ */}
            <section className="about-section">
              <div className="section-icon">💻</div>
              <h2>Công Nghệ Sử Dụng</h2>
              <div className="tech-list">
                <div className="tech-item">
                  <span className="tech-name">React</span>
                  <span className="tech-desc">Thư viện UI mạnh mẽ</span>
                </div>
                <div className="tech-item">
                  <span className="tech-name">Redux Toolkit</span>
                  <span className="tech-desc">Quản lý state toàn cục</span>
                </div>
                <div className="tech-item">
                  <span className="tech-name">React Router</span>
                  <span className="tech-desc">Điều hướng trang</span>
                </div>
                <div className="tech-item">
                  <span className="tech-name">Formik & Yup</span>
                  <span className="tech-desc">Form và validation</span>
                </div>
                <div className="tech-item">
                  <span className="tech-name">Axios</span>
                  <span className="tech-desc">HTTP client</span>
                </div>
                <div className="tech-item">
                  <span className="tech-name">Google OAuth</span>
                  <span className="tech-desc">Xác thực người dùng</span>
                </div>
                <div className="tech-item">
                  <span className="tech-name">MockAPI.io</span>
                  <span className="tech-desc">Backend RESTful API</span>
                </div>
                <div className="tech-item">
                  <span className="tech-name">Vite</span>
                  <span className="tech-desc">Build tool nhanh</span>
                </div>
              </div>
            </section>

            {/* Hướng dẫn */}
            <section className="about-section highlight-section">
              <div className="section-icon">📚</div>
              <h2>Hướng Dẫn Sử Dụng</h2>
              <ol className="guide-list">
                <li>Đăng nhập bằng tài khoản Google của bạn</li>
                <li>Xem danh sách hoa lan trên trang chủ</li>
                <li>Click vào hoa lan để xem chi tiết</li>
                <li>Thêm hoa lan mới bằng nút "Thêm Orchid"</li>
                <li>Chỉnh sửa hoặc xóa hoa lan khi cần</li>
                <li>Tận hưởng trải nghiệm quản lý bộ sưu tập!</li>
              </ol>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
