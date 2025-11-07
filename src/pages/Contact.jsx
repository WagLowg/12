import Layout from '../components/Layout';
import '../styles/Contact.css';

/**
 * Trang Contact - Thông tin liên hệ
 * 
 * Chức năng:
 * - Hiển thị thông tin liên hệ
 * - Các kênh hỗ trợ
 */
export default function Contact() {
  return (
    <Layout>
      <div className="contact-page">
        <div className="contact-container">
          {/* Hero Section */}
          <div className="contact-hero">
            <h1 className="contact-title">📞 Liên Hệ Với Chúng Tôi</h1>
            <p className="contact-subtitle">
              Chúng tôi luôn sẵn sàng hỗ trợ bạn!
            </p>
          </div>

          {/* Contact Cards */}
          <div className="contact-cards">
            {/* Email */}
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3>Email</h3>
              <p className="contact-info">orchidshop@example.com</p>
              <p className="contact-desc">Gửi email cho chúng tôi bất cứ lúc nào</p>
            </div>

            {/* Phone */}
            <div className="contact-card">
              <div className="contact-icon">📱</div>
              <h3>Điện Thoại</h3>
              <p className="contact-info">+84 123 456 789</p>
              <p className="contact-desc">Liên hệ trực tiếp qua hotline</p>
            </div>

            {/* Address */}
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3>Địa Chỉ</h3>
              <p className="contact-info">Hồ Chí Minh, Việt Nam</p>
              <p className="contact-desc">Đến thăm cửa hàng của chúng tôi</p>
            </div>

            {/* Social */}
            <div className="contact-card">
              <div className="contact-icon">🌐</div>
              <h3>Mạng Xã Hội</h3>
              <p className="contact-info">@orchidshop</p>
              <p className="contact-desc">Theo dõi chúng tôi trên social media</p>
            </div>
          </div>

          {/* Support Section */}
          <div className="support-section">
            <h2>🛟 Hỗ Trợ & FAQ</h2>
            <div className="faq-list">
              <div className="faq-item">
                <h4>❓ Làm sao để đăng nhập?</h4>
                <p>Nhấn vào nút "Đăng nhập" và chọn tài khoản Google của bạn.</p>
              </div>
              <div className="faq-item">
                <h4>❓ Tôi có thể thêm hoa lan mà không đăng nhập không?</h4>
                <p>Không, bạn cần đăng nhập để thêm, sửa hoặc xóa hoa lan.</p>
              </div>
              <div className="faq-item">
                <h4>❓ Dữ liệu của tôi có an toàn không?</h4>
                <p>Có, dữ liệu được lưu trữ an toàn trên MockAPI.io và chỉ bạn mới có thể quản lý.</p>
              </div>
              <div className="faq-item">
                <h4>❓ Tôi gặp lỗi, phải làm sao?</h4>
                <p>Hãy liên hệ với chúng tôi qua email hoặc hotline để được hỗ trợ nhanh chóng.</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="cta-section">
            <h2>Sẵn Sàng Bắt Đầu?</h2>
            <p>Đăng nhập ngay để quản lý bộ sưu tập hoa lan của bạn!</p>
            <button 
              onClick={() => window.location.href = '/login'}
              className="cta-button"
            >
              🌸 Đăng Nhập Ngay
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
