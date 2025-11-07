import { createSlice } from '@reduxjs/toolkit';

/**
 * Orchid Slice - Quản lý danh sách orchids
 * 
 * State bao gồm:
 * - orchids: Mảng chứa danh sách orchids
 * - loading: Trạng thái đang tải dữ liệu
 * - error: Thông báo lỗi (nếu có)
 */
const orchidSlice = createSlice({
  name: 'orchid',
  initialState: {
    orchids: [],
    loading: false,
    error: null,
  },
  reducers: {
    /**
     * Bắt đầu fetch dữ liệu
     */
    fetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    /**
     * Fetch thành công - cập nhật danh sách orchids
     */
    fetchSuccess: (state, action) => {
      state.loading = false;
      state.orchids = action.payload;
    },
    /**
     * Fetch thất bại - lưu lỗi
     */
    fetchFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    /**
     * Thêm orchid mới vào danh sách
     */
    addOrchid: (state, action) => {
      state.orchids.push(action.payload);
    },
    /**
     * Cập nhật orchid trong danh sách
     */
    updateOrchidInList: (state, action) => {
      const index = state.orchids.findIndex(o => o.id === action.payload.id);
      if (index !== -1) {
        state.orchids[index] = action.payload;
      }
    },
    /**
     * Xóa orchid khỏi danh sách
     */
    removeOrchid: (state, action) => {
      state.orchids = state.orchids.filter(o => o.id !== action.payload);
    },
  },
});

export const {
  fetchStart,
  fetchSuccess,
  fetchFailure,
  addOrchid,
  updateOrchidInList,
  removeOrchid,
} = orchidSlice.actions;

export default orchidSlice.reducer;

