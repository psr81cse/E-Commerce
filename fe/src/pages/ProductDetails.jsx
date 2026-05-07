import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaHeart, FaStar, FaChevronLeft, FaMinus, FaPlus, FaTruck, FaShieldAlt } from 'react-icons/fa';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, wishlist } = useCart();

  useEffect(() => {
    const found = products.find(p => p.id === parseInt(id));
    setProduct(found);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return (
    <div className="container py-5 text-center">
      <h3>Product not found</h3>
      <Link to="/products" className="btn btn-primary mt-3">Back to Shop</Link>
    </div>
  );

  const isInWishlist = wishlist.some(item => item.id === product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="container py-5">
      <Link to="/products" className="btn btn-link text-decoration-none text-muted mb-4 p-0 d-flex align-items-center">
        <FaChevronLeft className="me-2" /> Back to Products
      </Link>

      <div className="row g-5">
        {/* Product Images */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm overflow-hidden mb-4">
            <img src={product.image} alt={product.title} className="img-fluid" style={{ minHeight: '400px', objectFit: 'cover' }} />
          </div>
          <div className="row g-3">
            {product.gallery?.map((img, idx) => (
              <div key={idx} className="col-3">
                <div className="card border-0 shadow-sm cursor-pointer overflow-hidden">
                  <img src={img} alt={`Gallery ${idx}`} className="img-fluid" style={{ height: '80px', objectFit: 'cover' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="col-lg-6">
          <span className="badge bg-primary-soft text-primary mb-2 px-3 py-2" style={{ backgroundColor: 'rgba(13, 110, 253, 0.1)' }}>
            {product.category}
          </span>
          <h1 className="display-5 fw-bold mb-3">{product.title}</h1>
          
          <div className="d-flex align-items-center mb-4">
            <div className="text-warning me-2">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className={i < Math.floor(product.rating.rate) ? 'text-warning' : 'text-muted'} />
              ))}
            </div>
            <span className="text-muted small">({product.rating.count} Customer Reviews)</span>
          </div>

          <h2 className="text-primary fw-bold mb-4">${product.price}</h2>
          
          <p className="text-muted lead mb-5">
            {product.description}
          </p>

          <div className="d-flex align-items-center gap-3 mb-5">
            <div className="input-group" style={{ width: '130px' }}>
              <button className="btn btn-outline-secondary" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                <FaMinus />
              </button>
              <input type="text" className="form-control text-center" value={quantity} readOnly />
              <button className="btn btn-outline-secondary" onClick={() => setQuantity(q => q + 1)}>
                <FaPlus />
              </button>
            </div>
            <button 
              className="btn btn-primary btn-lg px-5 d-flex align-items-center gap-2"
              onClick={() => addToCart(product, quantity)}
            >
              <FaShoppingCart /> Add to Cart
            </button>
            <button 
              className={`btn btn-outline-danger btn-lg rounded-circle p-2 px-3 ${isInWishlist ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
            >
              <FaHeart />
            </button>
          </div>

          <div className="card bg-light border-0 p-4">
            <div className="d-flex gap-4">
              <div className="d-flex align-items-center gap-2">
                <FaTruck className="text-primary" />
                <span className="small fw-semibold">Free Delivery</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaShieldAlt className="text-primary" />
                <span className="small fw-semibold">1 Year Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-5 pt-5">
        <h3 className="fw-bold mb-4">Related Products</h3>
        <div className="row g-4">
          {relatedProducts.map(item => (
            <div key={item.id} className="col-6 col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <img src={item.image} className="card-img-top" alt={item.title} style={{ height: '150px', objectFit: 'cover' }} />
                <div className="card-body">
                  <h6 className="card-title text-truncate mb-2">{item.title}</h6>
                  <p className="fw-bold text-primary mb-0">${item.price}</p>
                  <Link to={`/product/${item.id}`} className="stretched-link"></Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
