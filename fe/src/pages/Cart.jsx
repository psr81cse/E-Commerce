import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTrash, FaMinus, FaPlus, FaArrowLeft, FaShoppingBag } from 'react-icons/fa';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="mb-4">
          <FaShoppingBag size={80} className="text-muted opacity-25" />
        </div>
        <h2 className="fw-bold">Your cart is empty</h2>
        <p className="text-muted mb-4">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products" className="btn btn-primary btn-lg px-5">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-5 d-flex align-items-center gap-3">
        Shopping Cart <span className="badge bg-light text-primary">{cartItems.length} items</span>
      </h2>

      <div className="row g-5">
        {/* Cart Items */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm overflow-hidden">
            <div className="table-responsive">
              <table className="table table-borderless align-middle mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="py-3">Price</th>
                    <th className="py-3">Quantity</th>
                    <th className="py-3">Subtotal</th>
                    <th className="py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map(item => (
                    <tr key={item.id} className="border-bottom">
                      <td className="px-4 py-4">
                        <div className="d-flex align-items-center gap-3">
                          <img src={item.image} alt={item.title} className="rounded" style={{ width: '70px', height: '70px', objectFit: 'cover' }} />
                          <div>
                            <h6 className="mb-1 text-truncate" style={{ maxWidth: '200px' }}>{item.title}</h6>
                            <span className="text-muted small">{item.category}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4">${item.price}</td>
                      <td className="py-4">
                        <div className="input-group input-group-sm" style={{ width: '100px' }}>
                          <button className="btn btn-outline-secondary" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                            <FaMinus />
                          </button>
                          <input type="text" className="form-control text-center" value={item.quantity} readOnly />
                          <button className="btn btn-outline-secondary" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            <FaPlus />
                          </button>
                        </div>
                      </td>
                      <td className="py-4 fw-bold">${(item.price * item.quantity).toFixed(2)}</td>
                      <td className="py-4 text-end px-4">
                        <button className="btn btn-outline-danger btn-sm border-0" onClick={() => removeFromCart(item.id)}>
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-4">
            <Link to="/products" className="btn btn-link text-decoration-none text-muted d-flex align-items-center gap-2 p-0">
              <FaArrowLeft /> Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm p-4 sticky-top" style={{ top: '100px' }}>
            <h5 className="fw-bold mb-4">Order Summary</h5>
            
            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span className="text-muted">Shipping</span>
              <span className="text-success">Free</span>
            </div>
            <div className="d-flex justify-content-between mb-4">
              <span className="text-muted">Taxes</span>
              <span>Calculated at checkout</span>
            </div>
            
            <div className="mb-4">
              <label className="form-label small fw-bold">Coupon Code</label>
              <div className="input-group">
                <input type="text" className="form-control" placeholder="Enter code" />
                <button className="btn btn-outline-primary">Apply</button>
              </div>
            </div>

            <hr className="my-4" />
            
            <div className="d-flex justify-content-between mb-4">
              <span className="h5 fw-bold mb-0">Total</span>
              <span className="h4 fw-bold text-primary mb-0">${cartTotal.toFixed(2)}</span>
            </div>

            <button 
              className="btn btn-primary btn-lg w-100 py-3"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
