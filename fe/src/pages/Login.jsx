import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaEnvelope, FaLock, FaSignInAlt, FaUserShield } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError('Invalid email or password. Use any email containing "admin" for admin access.');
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
                <FaSignInAlt size={30} />
              </div>
              <h3 className="fw-bold">Welcome Back</h3>
              <p className="text-muted small">Login to your account to continue</p>
            </div>

            {error && (
              <div className="alert alert-danger small py-2 mb-4" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-bold">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><FaEnvelope /></span>
                  <input 
                    type="email" 
                    className="form-control bg-light border-0" 
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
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
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2 mb-3 d-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                {loading ? <span className="spinner-border spinner-border-sm"></span> : <><FaSignInAlt /> Login</>}
              </button>
            </form>

            <div className="text-center">
              <p className="small text-muted mb-4">
                Don't have an account? <Link to="/signup" className="text-primary text-decoration-none fw-bold">Sign Up</Link>
              </p>
              
              <div className="bg-light p-3 rounded text-start small">
                <p className="fw-bold mb-2 d-flex align-items-center gap-2">
                  <FaUserShield /> Demo Accounts:
                </p>
                <ul className="list-unstyled mb-0 opacity-75">
                  <li><strong>Customer:</strong> user@example.com</li>
                  <li><strong>Admin:</strong> admin@example.com</li>
                  <li><strong>Password:</strong> any password</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
