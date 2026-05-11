import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('🎉 Login successful!');
        localStorage.setItem('client_token', data.token);
        setTimeout(() => navigate('/results'), 1200);
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error');
    }
    setLoading(false);
  };

  const customStyles = {
    pageBackground: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #ecfdf5 100%)',
      position: 'relative',
      overflow: 'hidden'
    },
    gradientText: {
      background: 'linear-gradient(135deg, #2563eb, #0891b2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    card: {
      borderRadius: '20px',
      transition: 'all 0.3s ease',
      border: 'none',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.1)'
    },
    animatedBg: {
      position: 'absolute',
      background: 'rgba(59, 130, 246, 0.05)',
      borderRadius: '50%',
      animation: 'pulse 3s ease-in-out infinite'
    },
    gradientBtn: {
      background: 'linear-gradient(135deg, #2563eb, #0891b2)',
      border: 'none',
      transition: 'all 0.3s ease'
    }
  };

  return (
    <>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.1; transform: scale(1.1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .gradient-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
        }
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 50px rgba(0,0,0,0.15);
        }
        .form-control:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 0.2rem rgba(37, 99, 235, 0.25);
        }
        .login-form {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>

      <Navbar />

      <div style={customStyles.pageBackground} className="d-flex align-items-center justify-content-center">
        {/* Animated Background Elements */}
        <div className="position-absolute w-100 h-100">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              style={{
                ...customStyles.animatedBg,
                width: `${Math.random() * 150 + 30}px`,
                height: `${Math.random() * 150 + 30}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        <div className="container position-relative" style={{ zIndex: 10 }}>
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-5">
              <div className="login-form">
                <div className="card card-hover" style={customStyles.card}>
                  <div className="card-body p-5">
                    {/* Logo/Icon Section */}
                    <div className="text-center mb-4">
                      <div 
                        className="d-inline-flex align-items-center justify-content-center mb-3"
                        style={{
                          width: '80px',
                          height: '80px',
                          background: 'linear-gradient(135deg, #dbeafe, #cffafe)',
                          borderRadius: '20px'
                        }}
                      >
                        <i className="bi bi-person-circle" style={{ fontSize: '40px', color: '#2563eb' }}></i>
                      </div>
                      <h2 className="mb-2 fw-bold" style={customStyles.gradientText}>
                        Client Login
                      </h2>
                      <p className="text-muted">Access your test results and reports</p>
                    </div>

                    {error && (
                      <div className="alert alert-danger border-0" style={{ borderRadius: '12px', background: 'rgba(220, 53, 69, 0.1)' }} role="alert">
                        <i className="bi bi-exclamation-triangle me-2"></i>{error}
                      </div>
                    )}
                    {success && (
                      <div className="alert alert-success border-0" style={{ borderRadius: '12px', background: 'rgba(25, 135, 84, 0.1)' }} role="alert">
                        <i className="bi bi-check-circle me-2"></i>{success}
                      </div>
                    )}

                    <form onSubmit={handleSubmit}>
                      <div className="mb-4">
                        <label htmlFor="email" className="form-label fw-semibold text-dark">
                          <i className="bi bi-envelope me-2 text-primary"></i>Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          className="form-control form-control-lg"
                          style={{ 
                            borderRadius: '12px', 
                            border: '2px solid #e5e7eb',
                            padding: '16px 20px',
                            fontSize: '16px'
                          }}
                          placeholder="you@example.com"
                          required
                        />
                      </div>

                      <div className="mb-4">
                        <label htmlFor="password" className="form-label fw-semibold text-dark">
                          <i className="bi bi-lock me-2 text-primary"></i>Password
                        </label>
                        <input
                          type="password"
                          name="password"
                          value={form.password}
                          onChange={handleChange}
                          className="form-control form-control-lg"
                          style={{ 
                            borderRadius: '12px', 
                            border: '2px solid #e5e7eb',
                            padding: '16px 20px',
                            fontSize: '16px'
                          }}
                          placeholder="Enter your password"
                          required
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn btn-lg w-100 mb-3 fw-semibold gradient-btn"
                        style={{
                          ...customStyles.gradientBtn,
                          borderRadius: '12px',
                          padding: '16px 32px',
                          fontSize: '16px',
                          color: 'white'
                        }}
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                            Logging in...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-box-arrow-in-right me-2"></i>Log In
                          </>
                        )}
                      </button>

                      <Link 
                        to="/register" 
                        className="btn btn-outline-primary btn-lg w-100 fw-semibold"
                        style={{
                          borderRadius: '12px',
                          padding: '16px 32px',
                          fontSize: '16px',
                          border: '2px solid #2563eb',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <i className="bi bi-person-plus me-2"></i>Create New Account
                      </Link>
                    </form>
                  </div>
                </div>

                <div className="text-center mt-4">
                  <p className="text-muted">
                    Need help? <a href="#" className="text-decoration-none fw-semibold" style={{ color: '#2563eb' }}>Contact support</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;