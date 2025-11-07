import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { getOrchidById, createOrchid, updateOrchid } from '../api/orchidApi';
import { addOrchid, updateOrchidInList } from '../store/orchidSlice';
import Layout from '../components/Layout';
import '../styles/CreateOrEdit.css';

/**
 * Schema validation với Yup
 * Định nghĩa các rule validate cho form
 */
const orchidSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Tên phải có ít nhất 2 ký tự')
    .max(100, 'Tên không được quá 100 ký tự')
    .required('Tên là bắt buộc'),
  price: Yup.number()
    .positive('Giá phải là số dương')
    .required('Giá là bắt buộc'),
  category: Yup.string()
    .min(2, 'Phân loại phải có ít nhất 2 ký tự')
    .max(50, 'Phân loại không được quá 50 ký tự')
    .required('Phân loại là bắt buộc'),
  image: Yup.string()
    .url('Link hình ảnh không hợp lệ')
    .required('Link hình ảnh là bắt buộc'),
  color: Yup.string()
    .max(30, 'Màu sắc không được quá 30 ký tự'),
  origin: Yup.string()
    .max(50, 'Xuất xứ không được quá 50 ký tự'),
  description: Yup.string()
    .max(500, 'Mô tả không được quá 500 ký tự'),
  isNatural: Yup.boolean(),
});

/**
 * Trang CreateOrEdit - Tạo mới hoặc chỉnh sửa orchid
 * 
 * Chức năng:
 * - Form với validation bằng Formik và Yup
 * - Tạo mới orchid (nếu không có ID)
 * - Chỉnh sửa orchid (nếu có ID)
 * - Protected route - chỉ cho phép khi đã đăng nhập
 */
export default function CreateOrEdit() {
  const { id } = useParams(); // ID từ URL (có = edit, không = create)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState({
    name: '',
    price: '',
    category: '',
    image: '',
    color: '',
    origin: '',
    description: '',
    isNatural: true,
  });

  const isEditMode = !!id; // true nếu đang edit, false nếu đang create

  /**
   * Kiểm tra đăng nhập - redirect nếu chưa đăng nhập
   */
  useEffect(() => {
    if (!isAuthenticated) {
      alert('Vui lòng đăng nhập để thực hiện chức năng này!');
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  /**
   * Nếu là edit mode, load dữ liệu orchid cần edit
   */
  useEffect(() => {
    if (isEditMode) {
      fetchOrchidData();
    }
  }, [id]);

  /**
   * Lấy dữ liệu orchid để edit
   */
  const fetchOrchidData = async () => {
    setLoading(true);
    try {
      const data = await getOrchidById(id);
      setInitialValues({
        name: data.name || '',
        price: data.price || '',
        category: data.category || '',
        image: data.image || '',
        color: data.color || '',
        origin: data.origin || '',
        description: data.description || '',
        isNatural: data.isNatural !== undefined ? data.isNatural : true,
      });
    } catch (error) {
      console.error('Lỗi khi lấy dữ liệu orchid:', error);
      alert('Không thể tải dữ liệu. Vui lòng thử lại!');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Xử lý submit form
   * @param {Object} values - Giá trị form
   * @param {Object} actions - Formik actions
   */
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      if (isEditMode) {
        // Cập nhật orchid
        const updatedOrchid = await updateOrchid(id, values);
        dispatch(updateOrchidInList(updatedOrchid));
        alert('Cập nhật thành công!');
      } else {
        // Tạo mới orchid
        const newOrchid = await createOrchid(values);
        dispatch(addOrchid(newOrchid));
        alert('Thêm mới thành công!');
      }
      navigate('/');
    } catch (error) {
      console.error('Lỗi khi lưu orchid:', error);
      alert('Lưu thất bại. Vui lòng thử lại!');
    } finally {
      setSubmitting(false);
    }
  };

  /**
   * Quay về trang chủ
   */
  const handleCancel = () => {
    navigate('/');
  };

  // Hiển thị loading khi đang fetch data (edit mode)
  if (loading) {
    return (
      <Layout>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Đang tải dữ liệu...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="create-edit-page">
        <div className="form-container">
          {/* Header */}
          <div className="form-header">
            <h1 className="form-title">
              {isEditMode ? '✏️ Chỉnh Sửa Hoa Lan' : '🌸 Thêm Hoa Lan Mới'}
            </h1>
            <p className="form-subtitle">
              {isEditMode 
                ? 'Cập nhật thông tin hoa lan của bạn' 
                : 'Điền thông tin để thêm hoa lan mới vào bộ sưu tập'
              }
            </p>
          </div>

          {/* Formik Form */}
          <Formik
            initialValues={initialValues}
            validationSchema={orchidSchema}
            onSubmit={handleSubmit}
            enableReinitialize={true} // Cho phép reset khi initialValues thay đổi
          >
            {({ isSubmitting, values, setFieldValue }) => (
              <Form className="orchid-form">
                {/* Tên hoa lan */}
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Tên hoa lan <span className="required">*</span>
                  </label>
                  <Field
                    type="text"
                    name="name"
                    id="name"
                    className="form-input"
                    placeholder="VD: Lan Hồ Điệp Trắng"
                  />
                  <ErrorMessage name="name" component="div" className="error-message" />
                </div>

                {/* Giá */}
                <div className="form-group">
                  <label htmlFor="price" className="form-label">
                    Giá (USD) <span className="required">*</span>
                  </label>
                  <Field
                    type="number"
                    name="price"
                    id="price"
                    className="form-input"
                    placeholder="VD: 29.99"
                    step="0.01"
                  />
                  <ErrorMessage name="price" component="div" className="error-message" />
                </div>

                {/* Phân loại */}
                <div className="form-group">
                  <label htmlFor="category" className="form-label">
                    Phân loại <span className="required">*</span>
                  </label>
                  <Field
                    type="text"
                    name="category"
                    id="category"
                    className="form-input"
                    placeholder="VD: Phalaenopsis, Dendrobium"
                  />
                  <ErrorMessage name="category" component="div" className="error-message" />
                </div>

                {/* Link hình ảnh */}
                <div className="form-group">
                  <label htmlFor="image" className="form-label">
                    Link hình ảnh <span className="required">*</span>
                  </label>
                  <Field
                    type="url"
                    name="image"
                    id="image"
                    className="form-input"
                    placeholder="https://example.com/image.jpg"
                  />
                  <ErrorMessage name="image" component="div" className="error-message" />
                  
                  {/* Preview ảnh */}
                  {values.image && (
                    <div className="image-preview">
                      <img src={values.image} alt="Preview" />
                    </div>
                  )}
                </div>

                {/* Màu sắc */}
                <div className="form-group">
                  <label htmlFor="color" className="form-label">
                    Màu sắc
                  </label>
                  <Field
                    type="text"
                    name="color"
                    id="color"
                    className="form-input"
                    placeholder="VD: Trắng, Tím, Vàng"
                  />
                  <ErrorMessage name="color" component="div" className="error-message" />
                </div>

                {/* Xuất xứ */}
                <div className="form-group">
                  <label htmlFor="origin" className="form-label">
                    Xuất xứ
                  </label>
                  <Field
                    type="text"
                    name="origin"
                    id="origin"
                    className="form-input"
                    placeholder="VD: Việt Nam, Thái Lan"
                  />
                  <ErrorMessage name="origin" component="div" className="error-message" />
                </div>

                {/* Loại (Tự nhiên / Lai) */}
                <div className="form-group">
                  <label className="form-label">
                    Loại hoa lan
                  </label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <Field
                        type="radio"
                        name="isNatural"
                        value="true"
                        checked={values.isNatural === true}
                        onChange={() => setFieldValue('isNatural', true)}
                      />
                      <span>🌿 Tự nhiên</span>
                    </label>
                    <label className="radio-label">
                      <Field
                        type="radio"
                        name="isNatural"
                        value="false"
                        checked={values.isNatural === false}
                        onChange={() => setFieldValue('isNatural', false)}
                      />
                      <span>🧬 Lai</span>
                    </label>
                  </div>
                </div>

                {/* Mô tả */}
                <div className="form-group">
                  <label htmlFor="description" className="form-label">
                    Mô tả
                  </label>
                  <Field
                    as="textarea"
                    name="description"
                    id="description"
                    className="form-textarea"
                    placeholder="Mô tả chi tiết về hoa lan..."
                    rows="4"
                  />
                  <ErrorMessage name="description" component="div" className="error-message" />
                </div>

                {/* Buttons */}
                <div className="form-actions">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn-cancel"
                    disabled={isSubmitting}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="btn-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting 
                      ? 'Đang lưu...' 
                      : (isEditMode ? 'Cập nhật' : 'Thêm mới')
                    }
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </Layout>
  );
}
