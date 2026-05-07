import React from 'react';
import { FaBox, FaTruck, FaMapMarkerAlt, FaCheckCircle, FaClock } from 'react-icons/fa';

const OrderTracking = () => {
  const statuses = [
    { label: 'Order Placed', icon: <FaClock />, date: 'May 07, 2024', status: 'completed' },
    { label: 'Packed', icon: <FaBox />, date: 'May 08, 2024', status: 'completed' },
    { label: 'Shipped', icon: <FaTruck />, date: 'May 09, 2024', status: 'active' },
    { label: 'Out for Delivery', icon: <FaMapMarkerAlt />, date: 'Pending', status: 'pending' },
    { label: 'Delivered', icon: <FaCheckCircle />, date: 'Pending', status: 'pending' },
  ];

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm p-4 mb-4 text-center">
            <h3 className="fw-bold mb-2">Track Your Order</h3>
            <p className="text-muted">Order ID: #ORD-928374</p>
            <div className="d-inline-flex bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill fw-bold">
              Estimated Delivery: May 12, 2024
            </div>
          </div>

          <div className="card border-0 shadow-sm p-4 pt-5">
            <div className="position-relative">
              {/* Progress Line */}
              <div className="position-absolute start-50 top-0 bottom-0 bg-light" style={{ width: '2px', transform: 'translateX(-50%)', zIndex: 0 }}></div>
              <div className="position-absolute start-50 top-0 bg-primary" style={{ width: '2px', height: '50%', transform: 'translateX(-50%)', zIndex: 0 }}></div>

              <div className="d-flex flex-column gap-5">
                {statuses.map((s, idx) => (
                  <div key={idx} className="d-flex align-items-center position-relative" style={{ zIndex: 1 }}>
                    <div className="flex-shrink-0 text-end pe-4" style={{ width: '45%' }}>
                      <h6 className={`fw-bold mb-0 ${s.status === 'pending' ? 'text-muted' : 'text-dark'}`}>{s.label}</h6>
                      <small className="text-muted">{s.date}</small>
                    </div>
                    <div className={`flex-shrink-0 rounded-circle d-flex align-items-center justify-content-center shadow-sm ${
                      s.status === 'completed' ? 'bg-primary text-white' : 
                      s.status === 'active' ? 'bg-white text-primary border border-primary' : 
                      'bg-white text-muted border'
                    }`} style={{ width: '50px', height: '50px' }}>
                      {s.icon}
                    </div>
                    <div className="flex-grow-1 ps-4" style={{ width: '45%' }}>
                      {s.status === 'active' && (
                        <div className="alert alert-primary py-2 px-3 small mb-0 d-inline-block">
                          Your order is in transit
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 text-center">
            <button className="btn btn-outline-primary px-4 py-2">Need Help? Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
