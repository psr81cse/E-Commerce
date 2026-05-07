import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaCreditCard, FaTruck, FaCheckCircle } from 'react-icons/fa';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isOrdered, setIsOrdered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsOrdered(true);
    setTimeout(() => {
      clearCart();
      navigate('/orders');
    }, 3000);
  };

  if (isOrdered) {
    return (
      <div className="container py-5 text-center">
        <div className="py-5">
          <FaCheckCircle size={80} className="text-success mb-4 animate-bounce" />
          <h2 className="fw-bold mb-3">Order Placed Successfully!</h2>
          <p className="text-muted mb-4">Your order #ORD-{Math.floor(Math.random() * 1000000)} has been placed. Redirecting to tracking...</p>
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-5">Checkout</h2>
      
      <div className="row g-5">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm p-4 mb-4">
            <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <FaTruck className="text-primary" /> Shipping Address
            </h5>
            <form id="checkout-form" onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label small fw-bold">First Name</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Last Name</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-bold">Address</label>
                  <input type="text" className="form-control" placeholder="1234 Main St" required />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">City</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-bold">State</label>
                  <select className="form-select" required>
                    <option value="">Choose...</option>
                    <option>California</option>
                    <option>New York</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label small fw-bold">Zip</label>
                  <input type="text" className="form-control" required />
                </div>
              </div>
            </form>
          </div>

          <div className="card border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <FaCreditCard className="text-primary" /> Payment Method
            </h5>
            <div className="row g-3">
              <div className="col-12">
                <div className="form-check border p-3 rounded mb-2">
                  <input className="form-check-input ms-0 me-3" type="radio" name="payment" id="credit" defaultChecked />
                  <label className="form-check-label fw-bold" htmlFor="credit">
                    Credit Card
                  </label>
                </div>
                <div className="form-check border p-3 rounded">
                  <input className="form-check-input ms-0 me-3" type="radio" name="payment" id="paypal" />
                  <label className="form-check-label fw-bold" htmlFor="paypal">
                    PayPal
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm p-4 sticky-top" style={{ top: '100px' }}>
            <h5 className="fw-bold mb-4">Order Summary</h5>
            {cartItems.map(item => (
              <div key={item.id} className="d-flex justify-content-between mb-2 small">
                <span className="text-muted">{item.title} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between mb-4">
              <span className="h5 fw-bold mb-0">Total</span>
              <span className="h4 fw-bold text-primary mb-0">${cartTotal.toFixed(2)}</span>
            </div>
            <button type="submit" form="checkout-form" className="btn btn-primary btn-lg w-100 py-3">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
