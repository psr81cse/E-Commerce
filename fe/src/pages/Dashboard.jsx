import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaShoppingBag, FaHeart, FaMapMarkerAlt, FaKey } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  const menuItems = [
    { title: 'My Orders', icon: <FaShoppingBag />, link: '/orders', desc: 'Track, return or buy things again' },
    { title: 'Wishlist', icon: <FaHeart />, link: '/wishlist', desc: 'View and manage your saved items' },
    { title: 'Saved Addresses', icon: <FaMapMarkerAlt />, link: '#', desc: 'Manage your delivery locations' },
    { title: 'Security Settings', icon: <FaKey />, link: '#', desc: 'Change password and account settings' },
  ];

  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* Profile Sidebar */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm p-4 text-center">
            <div className="mb-4">
              <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center p-4 shadow-lg" style={{ width: '100px', height: '100px' }}>
                <FaUser size={40} />
              </div>
            </div>
            <h4 className="fw-bold mb-1">{user?.name}</h4>
            <p className="text-muted mb-4">{user?.email}</p>
            <div className="d-flex justify-content-center gap-2 mb-4">
              <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                {user?.role === 'admin' ? 'Administrator' : 'Customer'}
              </span>
            </div>
            <hr />
            <button className="btn btn-outline-primary w-100">Edit Profile</button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="col-lg-8">
          <div className="row g-4">
            {menuItems.map((item, idx) => (
              <div key={idx} className="col-md-6">
                <Link to={item.link} className="text-decoration-none">
                  <div className="card border-0 shadow-sm p-4 h-100 transition hover-lift">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="bg-primary bg-opacity-10 text-primary p-3 rounded">
                        {item.icon}
                      </div>
                      <h5 className="fw-bold mb-0 text-dark">{item.title}</h5>
                    </div>
                    <p className="text-muted small mb-0">{item.desc}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <h5 className="fw-bold mb-4">Recent Activity</h5>
            <div className="card border-0 shadow-sm overflow-hidden">
              <ul className="list-group list-group-flush">
                <li className="list-group-item p-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-1">Order #ORD-928374 Shipped</h6>
                      <small className="text-muted">Your order is on the way to you</small>
                    </div>
                    <span className="text-muted small">2 hours ago</span>
                  </div>
                </li>
                <li className="list-group-item p-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-1">Login Detected</h6>
                      <small className="text-muted">New login from Chrome on Windows</small>
                    </div>
                    <span className="text-muted small">1 day ago</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
