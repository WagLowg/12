import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import orchidReducer from './orchidSlice';

/**
 * Cấu hình Redux Store
 * Store này quản lý toàn bộ state của ứng dụng
 */
const store = configureStore({
  reducer: {
    auth: authReducer,      // Quản lý trạng thái đăng nhập
    orchid: orchidReducer,  // Quản lý danh sách orchids
  },
});

export default store;

