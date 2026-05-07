import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signup(formData);
      navigate('/');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center py-5">
        <div className="col-md-5 col-lg-4">
          <div className="card border-0 shadow-lg p-4">
            <div className="text-center mb-4">
              <div className="bg-primary text-white rounded-circle d-inline-flex p-3 mb-3">
                <FaUserPlus size={30} />
              </div>
              <h3 className="fw-bold">Create Account</h3>
              <p className="text-muted small">Join us for a better shopping experience</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-bold">Full Name</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaUser /></span>
                  <input 
                    type="text" 
                    className="form-control bg-light border-0" 
                    placeholder="John Doe"
                    required 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaEnvelope /></span>
                  <input 
                    type="email" 
                    className="form-control bg-light border-0" 
                    placeholder="name@example.com"
                    required 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label small fw-bold">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaLock /></span>
                  <input 
                    type="password" 
                    className="form-control bg-light border-0" 
                    placeholder="••••••••"
                    required 
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2 mb-3"
                disabled={loading}
              >
                {loading ? <span className="spinner-border spinner-border-sm"></span> : 'Sign Up'}
              </button>
            </form>

            <div className="text-center">
              <p className="small text-muted">
                Already have an account? <Link to="/login" className="text-primary text-decoration-none fw-bold">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
