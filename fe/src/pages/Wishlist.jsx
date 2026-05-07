import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaHeart, FaShoppingCart, FaTrash } from 'react-icons/fa';

const Wishlist = () => {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="mb-4">
          <FaHeart size={80} className="text-muted opacity-25" />
        </div>
        <h2 className="fw-bold">Your wishlist is empty</h2>
        <p className="text-muted mb-4">Save items you like to see them here later.</p>
        <Link to="/products" className="btn btn-primary btn-lg px-5">Explore Products</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-5">My Wishlist ({wishlist.length})</h2>
      <div className="row g-4">
        {wishlist.map(product => (
          <div key={product.id} className="col-md-6 col-lg-4 col-xl-3">
            <div className="card h-100 border-0 shadow-sm overflow-hidden">
              <img src={product.image} alt={product.title} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} />
              <div className="card-body">
                <h6 className="card-title text-truncate">{product.title}</h6>
                <p className="fw-bold text-primary mb-3">${product.price}</p>
                <div className="d-flex gap-2">
                  <button 
                    className="btn btn-primary flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                    onClick={() => addToCart(product)}
                  >
                    <FaShoppingCart size={14} /> Add
                  </button>
                  <button 
                    className="btn btn-outline-danger"
                    onClick={() => toggleWishlist(product)}
                  >
                    <FaTrash size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
