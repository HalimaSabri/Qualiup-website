import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:8000/api/admin/login', form);
      setSuccess('Login successful!');
      localStorage.setItem('admin_token', response.data.token);
      setTimeout(() => navigate('/admin/dashboard'), 1000);
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || 'Login failed');
      } else {
        setError('Network error occurred');
      }
    }

    setLoading(false);
  };

  const customStyles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #ecfdf5 100%)',
      position: 'relative',
      overflow: 'hidden'
    },
    card: {
      borderRadius: '20px',
      transition: 'all 0.3s ease',
      border: 'none'
    },
    fadeInUp: {
      animation: isVisible ? 'fadeInUp 0.6s ease-out forwards' : 'none',
      opacity: isVisible ? 1 : 0
    },
    gradientText: {
      background: 'linear-gradient(135deg, #2563eb, #0891b2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    animatedBg: {
      position: 'absolute',
      background: 'rgba(59, 130, 246, 0.05)',
      borderRadius: '50%',
      animation: 'pulse 3s ease-in-out infinite'
    }
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.1; transform: scale(1.1); }
        }
        .gradient-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
        }
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .form-control:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 0.25rem rgba(37, 99, 235, 0.15);
        }
        .form-control {
          border-color: #e5e7eb;
          transition: all 0.3s ease;
          padding: 12px 16px;
          border-radius: 12px;
        }
        .alert {
          border-radius: 12px;
          border: none;
          animation: fadeInUp 0.4s ease-out forwards;
        }
        .btn-primary {
          background: linear-gradient(135deg, #2563eb, #0891b2);
          border: none;
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
        }
        .admin-icon {
          background: linear-gradient(135deg, #dc2626, #ea580c);
          color: white;
        }
      `}</style>

      <div>
        <Navbar />

        <div style={customStyles.container} className="pt-5">
          {/* Animated Background Elements */}
          <div className="position-absolute w-100 h-100">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                style={{
                  ...customStyles.animatedBg,
                  width: `${Math.random() * 120 + 30}px`,
                  height: `${Math.random() * 120 + 30}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>

          <div className="container position-relative" style={{ zIndex: 10, marginTop: '-10px' }}>
            <div className="row justify-content-center">
              <div className="col-md-6 col-lg-5">
                <div 
                  className="card shadow-lg border-0 card-hover" 
                  style={{ ...customStyles.card, ...customStyles.fadeInUp }}
                >
                  <div className="card-body p-5">
                    <div className="text-center mb-4">
                      <div 
                        className="d-inline-flex align-items-center justify-content-center mb-3 admin-icon"
                        style={{
                          width: '60px',
                          height: '60px',
                          borderRadius: '16px'
                        }}
                      >
                        <i className="bi bi-shield-lock" style={{ fontSize: '28px' }}></i>
                      </div>
                      <h1 className="mb-2 fw-bold" style={customStyles.gradientText}>
                        Admin Login
                      </h1>
                      <p className="text-muted mb-4">Access the administrative dashboard</p>
                      <div 
                        className="mx-auto"
                        style={{
                          width: '60px',
                          height: '3px',
                          background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                          borderRadius: '2px'
                        }}
                      ></div>
                    </div>

                    {error && (
                      <div className="alert alert-danger py-3 mb-4">
                        <i className="bi bi-exclamation-circle me-2"></i>
                        {error}
                      </div>
                    )}
                    {success && (
                      <div className="alert alert-success py-3 mb-4">
                        <i className="bi bi-check-circle me-2"></i>
                        {success}
                      </div>
                    )}

                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <label className="form-label fw-medium text-dark mb-2">
                          <i className="bi bi-envelope me-2"></i>
                          Email Address
                        </label>
                        <input 
                          className="form-control" 
                          name="email" 
                          value={form.email} 
                          onChange={handleChange} 
                          placeholder="Enter your email" 
                          type="email" 
                          required 
                        />
                      </div>

                      <div className="mb-4">
                        <label className="form-label fw-medium text-dark mb-2">
                          <i className="bi bi-lock me-2"></i>
                          Password
                        </label>
                        <input 
                          className="form-control" 
                          name="password" 
                          value={form.password} 
                          onChange={handleChange} 
                          placeholder="Enter your password" 
                          type="password" 
                          required 
                        />
                      </div>

                      <button 
                        className="btn btn-primary btn-lg w-100 fw-semibold gradient-btn" 
                        style={{ borderRadius: '12px', padding: '12px 32px' }}
                        type="submit"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Signing In...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            Sign In
                          </>
                        )}
                      </button>
                    </form>

                    <div className="text-center mt-4">
                      <div className="d-inline-flex align-items-center bg-danger bg-opacity-10 text-danger px-3 py-2 rounded-pill">
                        <i className="bi bi-shield-check me-2"></i>
                        <span className="small fw-medium">Secure Admin Access</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-4" style={{ ...customStyles.fadeInUp, animationDelay: '0.2s' }}>
                  <div className="card border-0" style={{ background: 'rgba(255,255,255,0.7)', borderRadius: '16px' }}>
                    <div className="card-body p-3">
                      <div className="row g-3">
                        <div className="col-4 text-center">
                          <i className="bi bi-shield-lock text-primary mb-1" style={{ fontSize: '20px' }}></i>
                          <div className="small fw-medium">Encrypted</div>
                        </div>
                        <div className="col-4 text-center">
                          <i className="bi bi-key text-success mb-1" style={{ fontSize: '20px' }}></i>
                          <div className="small fw-medium">Secure</div>
                        </div>
                        <div className="col-4 text-center">
                          <i className="bi bi-person-check text-info mb-1" style={{ fontSize: '20px' }}></i>
                          <div className="small fw-medium">Verified</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminLogin;
