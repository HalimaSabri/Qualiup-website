import React, { useState, useEffect } from 'react';

function Booking() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    appointment_date: '',
    time: '',
    test: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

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
      const { name, email, appointment_date, time, test } = form;
      const res = await fetch('http://127.0.0.1:8000/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('client_token')}`
        },
        body: JSON.stringify({ name, email, appointment_date, time, test }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('Booking successful!');
        setForm({
          name: '',
          email: '',
          appointment_date: '',
          time: '',
          test: ''
        });
        setTimeout(() => window.location.href = '/results', 1200);
      } else {
        setError(data.message || 'Booking failed');
      }
    } catch {
      setError('Network error');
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
        .input-group .form-control:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 0.25rem rgba(37, 99, 235, 0.15);
        }
        .input-group-text {
          border-color: #e5e7eb;
          color: #6b7280;
          transition: all 0.3s ease;
        }
        .input-group:focus-within .input-group-text {
          border-color: #2563eb;
          color: #2563eb;
          background-color: #eff6ff !important;
        }
        .form-control {
          border-color: #e5e7eb;
          transition: all 0.3s ease;
          padding: 12px 16px;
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
      `}</style>

      <div className="d-flex align-items-center justify-content-center" style={customStyles.container}>
        {/* Animated Background Elements */}
        <div className="position-absolute w-100 h-100">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              style={{
                ...customStyles.animatedBg,
                width: `${Math.random() * 150 + 40}px`,
                height: `${Math.random() * 150 + 40}px`,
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
            <div className="col-md-7 col-lg-6">
              <div 
                className="card shadow-lg border-0 card-hover" 
                style={{ ...customStyles.card, ...customStyles.fadeInUp }}
              >
                <div className="card-body p-5">
                  {/* Header */}
                  <div className="text-center mb-4">
                    <div 
                      className="d-inline-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #dbeafe, #cffafe)',
                        borderRadius: '16px'
                      }}
                    >
                      <i className="bi bi-calendar-plus" style={{ fontSize: '28px', color: '#2563eb' }}></i>
                    </div>
                    <h2 className="mb-2 fw-bold" style={customStyles.gradientText}>
                      Book an Appointment
                    </h2>
                    <p className="text-muted mb-4">Fill in your details to schedule your lab test</p>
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

                  {/* Alerts */}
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

                  {/* Form */}
                  <form onSubmit={handleSubmit} autoComplete="off">
                    <div className="mb-3 input-group">
                      <span className="input-group-text bg-white">
                        <i className="bi bi-person"></i>
                      </span>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        className="form-control"
                      />
                    </div>

                    <div className="mb-3 input-group">
                      <span className="input-group-text bg-white">
                        <i className="bi bi-envelope"></i>
                      </span>
                      <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        type="email"
                        required
                        className="form-control"
                      />
                    </div>

                    <div className="mb-3 input-group">
                      <span className="input-group-text bg-white">
                        <i className="bi bi-calendar-event"></i>
                      </span>
                      <input
                        name="appointment_date"
                        value={form.appointment_date}
                        onChange={handleChange}
                        type="date"
                        required
                        className="form-control"
                      />
                    </div>

                    <div className="mb-3 input-group">
                      <span className="input-group-text bg-white">
                        <i className="bi bi-clock"></i>
                      </span>
                      <input
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        type="time"
                        required
                        className="form-control"
                      />
                    </div>

                    <div className="mb-4 input-group">
                      <span className="input-group-text bg-white">
                        <i className="bi bi-clipboard-check"></i>
                      </span>
                      <input
                        name="test"
                        value={form.test}
                        onChange={handleChange}
                        placeholder="Test Type (e.g. Blood Test)"
                        required
                        className="form-control"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary btn-lg w-100 fw-semibold gradient-btn"
                      style={{ borderRadius: '12px', padding: '12px 32px' }}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Booking...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-calendar-plus me-2"></i>
                          Book Now
                        </>
                      )}
                    </button>
                  </form>

                  {/* Footer Badge */}
                  <div className="text-center mt-4">
                    <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                      <i className="bi bi-shield-check me-2"></i>
                      <span className="small fw-medium">ISO 17025 Certified</span>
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

export default Booking;