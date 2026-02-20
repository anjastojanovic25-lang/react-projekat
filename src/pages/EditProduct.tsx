import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById, addProduct, updateProduct } from '../services/productService';
import Toast from '../components/Toast';

const EditProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: '',
    rating: 0
  });

  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState({ message: '', type: 'success' as 'success' | 'error' });

  useEffect(() => {
    if (id) {
      const product = getProductById(Number(id));
      if (product) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData({
          name: product.name,
          description: product.description,
          imageUrl: product.imageUrl,
          rating: product.rating || 0
        });
      }
    }
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingClick = (rating: number) => {
    setFormData(prev => ({
      ...prev,
      rating
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.description || !formData.imageUrl) {
      setToastConfig({
        message: 'Please fill in all required fields',
        type: 'error'
      });
      setShowToast(true);
      return;
    }

    if (isEditMode) {
      updateProduct(Number(id), formData);
      setToastConfig({
        message: 'Product updated successfully!',
        type: 'success'
      });
    } else {
      addProduct(formData);
      setToastConfig({
        message: 'Product added successfully!',
        type: 'success'
      });
    }

    setShowToast(true);
    setTimeout(() => navigate('/'), 1000);
  };

  const handleCancel = () => {
    navigate(isEditMode ? `/product/${id}` : '/');
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star ${index < rating ? 'filled' : ''}`}
        onClick={() => handleRatingClick(index + 1)}
      >
        {index < rating ? '★' : '☆'}
      </span>
    ));
  };

  return (
    <div className="edit-product-page">
      <div className="edit-product-card">
        <h2>{isEditMode ? 'Edit Product' : 'Add New Product'}</h2>

        <form onSubmit={handleSubmit} className="edit-product-form">
          {/* Image Preview */}
          {formData.imageUrl && (
            <div className="image-preview">
              <img src={formData.imageUrl} alt="Product preview" />
            </div>
          )}

          {/* Product Name */}
          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter product name"
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description"
              rows={4}
              required
            />
          </div>

          {/* Image URL */}
          <div className="form-group">
            <label htmlFor="imageUrl">Image URL *</label>
            <input
              type="url"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              placeholder="Enter image URL"
              required
            />
          </div>

          {/* Rating */}
          <div className="form-group">
            <label>Rating</label>
            <div className="rating-selector">
              {renderStars(formData.rating)}
            </div>
            <small>Click on stars to set rating</small>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button type="submit" className="save-btn">
              {isEditMode ? 'Save Changes' : 'Add Product'}
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>

      {showToast && (
        <Toast
          message={toastConfig.message}
          type={toastConfig.type}
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export default EditProductPage;