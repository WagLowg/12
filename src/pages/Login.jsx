import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { login } from '../store/authSlice';
import '../styles/Login.css';

/**
 * Trang Login - Đăng nhập bằng Google
 * 
 * Chức năng:
 * - Hiển thị nút đăng nhập Google
 * - Xử lý callback sau khi đăng nhập thành công
 * - Lưu thông tin user vào Redux store
 * - Redirect về trang chủ sau khi đăng nhập
 */
export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  // Nếu đã đăng nhập, redirect về trang chủ
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  /**
   * Xử lý khi đăng nhập thành công
   * @param {Object} credentialResponse - Response từ Google chứa credential
   */
  const handleLoginSuccess = (credentialResponse) => {
    try {
      // Giải mã JWT token để lấy thông tin user
      const decoded = jwtDecode(credentialResponse.credential);
      
      // Lưu thông tin user vào Redux store
      dispatch(login({
        email: decoded.email,
        name: decoded.name,
        picture: decoded.picture,
      }));

      console.log('Đăng nhập thành công:', decoded);
      
      // Chuyển về trang chủ
      navigate('/');
    } catch (error) {
      console.error('Lỗi khi xử lý đăng nhập:', error);
      alert('Đăng nhập thất bại. Vui lòng thử lại!');
    }
  };

  /**
   * Xử lý khi đăng nhập thất bại
   */
  const handleLoginError = () => {
    console.error('Đăng nhập thất bại');
    alert('Không thể đăng nhập. Vui lòng kiểm tra kết nối và thử lại!');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          {/* Icon hoa lan */}
          <div className="login-icon">🌸</div>
          
          <h1 className="login-title">Chào mừng đến với Orchid Shop</h1>
          <p className="login-subtitle">
            Đăng nhập để quản lý bộ sưu tập hoa lan của bạn
          </p>

          {/* Nút đăng nhập Google */}
          <div className="login-button-container">
            <GoogleLogin
              onSuccess={handleLoginSuccess}
              onError={handleLoginError}
              theme="filled_blue"
              size="large"
              text="signin_with"
              shape="rectangular"
            />
          </div>

          {/* Thông tin bổ sung */}
          <div className="login-info">
            <p>✨ Đăng nhập để:</p>
            <ul>
              <li>Thêm hoa lan mới</li>
              <li>Chỉnh sửa thông tin</li>
              <li>Xóa các mục không cần thiết</li>
              <li>Quản lý bộ sưu tập của bạn</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
