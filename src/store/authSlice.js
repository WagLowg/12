import { createSlice } from '@reduxjs/toolkit';
import { USERS } from '../data/db';

/**
 * Auth Slice - Quản lý trạng thái đăng nhập người dùng
 * 
 * State bao gồm:
 * - isAuthenticated: Trạng thái đăng nhập (true/false)
 * - user: Thông tin người dùng (từ Google)
 * - role: Vai trò người dùng ('admin' hoặc 'member')
 */
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    user: null,
    role: null, // 'admin' or 'member'
  },
  reducers: {
    /**
     * Action để đăng nhập
     * @param {Object} state - State hiện tại
     * @param {Object} action - Action với payload chứa thông tin user
     */
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      // Determine role from USERS database
      const userRole = USERS[action.payload.email]?.role || null;
      state.role = userRole;
    },
    /**
     * Action để đăng xuất
     * @param {Object} state - State hiện tại
     */
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.role = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

// Selectors
export const selectIsAdmin = (state) => state.auth.role === 'admin';
export const selectIsMember = (state) => state.auth.role === 'member' || state.auth.role === 'admin';
export const selectUserEmail = (state) => state.auth.user?.email;

