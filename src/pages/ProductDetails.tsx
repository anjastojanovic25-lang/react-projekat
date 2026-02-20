import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProducts } from "../services/productService";
import { deleteProduct } from "../services/productService";
import ConfirmModal from "../components/ConfirmModal";
import { updateProduct } from "../services/productService";
import Toast from "../components/Toast";

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const products = getProducts();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="product-details-page">
        <div style={{ textAlign: "center", padding: "40px" }}>
          <h2>Product not found</h2>
          <button className="add-btn" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [currentRating, setCurrentRating] = useState(product.rating || 0);

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`star-interactive ${index < currentRating ? "filled" : ""}`}
        onClick={() => handleRating(index + 1)}
      >
        {index < currentRating ? "★" : "☆"}
      </span>
    ));
  };

  const handleEdit = () => {
    navigate(`/edit-product/${product.id}`);
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    deleteProduct(product.id);
    setShowDeleteModal(false);
    setToastMessage(`"${product.name}" has been deleted`);
    setShowToast(true);
    setTimeout(() => navigate("/"), 1000);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
  };

  const handleRating = (rating: number) => {
    setCurrentRating(rating);
    updateProduct(product.id, { ...product, rating });
    setToastMessage(`Rating updated to ${rating} stars`);
    setShowToast(true);
  };

  return (
    <div className="product-details-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to Products
      </button>
      <div className="product-details-card">
        {/* IMAGE */}
        <div className="product-details-image">
          <img src={product.imageUrl} alt={product.name} />
        </div>

        {/* INFO */}
        <div className="product-details-info">
          <h2>{product.name}</h2>

          <p className="product-details-description">{product.description}</p>

          <div className="product-details-rating">
            <span>Rate this product</span>
            <div className="stars">{renderStars()}</div>
            <small>Your rating: {currentRating || 0} out of 5 stars</small>
          </div>

          <div className="product-details-actions">
            <button className="edit-btn" onClick={handleEdit}>
              Edit Product
            </button>
            <button className="delete-btn" onClick={handleDelete}>
              Delete Product
            </button>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Product"
        message={`Are you sure you want to delete "${product.name}"? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
};

export default ProductDetailsPage;