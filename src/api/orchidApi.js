import axios from "axios";

// Base URL của MockAPI - thay đổi URL này nếu cần
const API_URL = "https://6903d64fd0f10a340b25dd61.mockapi.io/orchids";

/**
 * Lấy danh sách tất cả orchids
 * @returns {Promise} Danh sách orchids
 */
export const getOrchids = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách orchids:", error);
    throw error;
  }
};

/**
 * Lấy chi tiết một orchid theo ID
 * @param {string} id - ID của orchid
 * @returns {Promise} Thông tin chi tiết orchid
 */
export const getOrchidById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Lỗi khi lấy orchid có ID ${id}:`, error);
    throw error;
  }
};

/**
 * Tạo mới một orchid
 * @param {Object} orchidData - Dữ liệu orchid mới
 * @returns {Promise} Orchid vừa được tạo
 */
export const createOrchid = async (orchidData) => {
  try {
    const response = await axios.post(API_URL, orchidData);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi tạo orchid mới:", error);
    throw error;
  }
};

/**
 * Cập nhật thông tin orchid
 * @param {string} id - ID của orchid cần cập nhật
 * @param {Object} orchidData - Dữ liệu cập nhật
 * @returns {Promise} Orchid đã được cập nhật
 */
export const updateOrchid = async (id, orchidData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, orchidData);
    return response.data;
  } catch (error) {
    console.error(`Lỗi khi cập nhật orchid có ID ${id}:`, error);
    throw error;
  }
};

/**
 * Xóa một orchid
 * @param {string} id - ID của orchid cần xóa
 * @returns {Promise} Kết quả xóa
 */
export const deleteOrchid = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Lỗi khi xóa orchid có ID ${id}:`, error);
    throw error;
  }
};
