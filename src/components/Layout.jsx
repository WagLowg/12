import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import '../styles/Layout.css';

/**
 * Layout Component - Giao diện chung cho toàn bộ ứng dụng
 * Bao gồm: Navigation bar, User info, Logout button
 * 
 * @param {Object} props - Props component
 * @param {ReactNode} props.children - Nội dung các trang con
 */
const Layout = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Lấy thông tin user từ Redux store
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  /**
   * Xử lý đăng xuất
   */
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="layout">
      {/* Header với Navigation */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <Link to="/">🌸 Orchid Shop</Link>
            </div>
            
            <nav className="nav">
              <Link to="/" className="nav-link">Trang chủ</Link>
              <Link to="/about" className="nav-link">Giới thiệu</Link>
              <Link to="/contact" className="nav-link">Liên hệ</Link>
              
              {/* Hiển thị menu khác nhau cho user đã/chưa đăng nhập */}
              {isAuthenticated ? (
                <>
                  <Link to="/create" className="nav-link btn-create">
                    + Thêm Orchid
                  </Link>
                  <div className="user-info">
                    {user?.picture && (
                      <img 
                        src={user.picture} 
                        alt={user.name} 
                        className="user-avatar"
                      />
                    )}
                    <span className="user-name">{user?.name}</span>
                    <button onClick={handleLogout} className="btn-logout">
                      Đăng xuất
                    </button>
                  </div>
                </>
              ) : (
                <Link to="/login" className="nav-link btn-login">
                  Đăng nhập
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Nội dung chính */}
      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2025 Orchid Shop - Quản lý hoa lan đẹp</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

