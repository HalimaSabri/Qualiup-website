import React, { useEffect, useState } from 'react';

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    fetch('http://localhost:8000/api/admin/appointments', {
      headers: { 'Authorization': 'Bearer ' + token }
    })
      .then(res => res.json())
      .then(setAppointments)
      .catch(() => setError('Failed to fetch appointments'));
  }, []);

  const customStyles = {
    hero: {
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
      border: 'none'
    },
    animatedBg: {
      position: 'absolute',
      background: 'rgba(59, 130, 246, 0.05)',
      borderRadius: '50%',
      animation: 'pulse 3s ease-in-out infinite'
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadge = (date) => {
    const appointmentDate = new Date(date);
    const now = new Date();
    const isUpcoming = appointmentDate > now;
    
    return isUpcoming 
      ? { class: 'bg-success bg-opacity-10 text-success', text: 'Upcoming' }
      : { class: 'bg-secondary bg-opacity-10 text-secondary', text: 'Past' };
  };

  return (
    <div style={customStyles.hero}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.1; transform: scale(1.1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .appointment-card {
          transition: all 0.3s ease;
          animation: fadeInUp 0.6s ease-out;
        }
        .appointment-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.15);
        }
        .alert-danger {
          background: linear-gradient(135deg, #fef2f2, #fecaca);
          border: 1px solid #ef4444;
          color: #7f1d1d;
        }
        .stats-card {
          background: linear-gradient(135deg, #f8fafc, #eff6ff);
          border: none;
          transition: all 0.3s ease;
        }
        .stats-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.1);
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="position-absolute w-100 h-100">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            style={{
              ...customStyles.animatedBg,
              width: `${Math.random() * 120 + 40}px`,
              height: `${Math.random() * 120 + 40}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="container py-5 position-relative" style={{ zIndex: 10 }}>
        <div className="col-lg-10 mx-auto">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold mb-4">
              Client{' '}
              <span style={customStyles.gradientText}>Appointments</span>
            </h1>
            <div 
              className="mx-auto mb-3"
              style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                borderRadius: '2px'
              }}
            ></div>
            <p className="text-muted fs-5">Manage and track all client appointments</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="alert alert-danger rounded-pill px-4 py-3 mb-4">
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Stats Cards */}
          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="card stats-card h-100" style={customStyles.card}>
                <div className="card-body p-4 text-center">
                  <div 
                    className="d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      background: 'linear-gradient(135deg, #dbeafe, #cffafe)',
                      borderRadius: '15px'
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                  </div>
                  <div className="h3 fw-bold text-primary mb-1">{appointments.length}</div>
                  <div className="text-muted">Total Appointments</div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card stats-card h-100" style={customStyles.card}>
                <div className="card-body p-4 text-center">
                  <div 
                    className="d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)',
                      borderRadius: '15px'
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                  <div className="h3 fw-bold text-success mb-1">
                    {appointments.filter(app => new Date(app.appointment_date) > new Date()).length}
                  </div>
                  <div className="text-muted">Upcoming</div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card stats-card h-100" style={customStyles.card}>
                <div className="card-body p-4 text-center">
                  <div 
                    className="d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                      borderRadius: '15px'
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-warning">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12,6 12,12 16,14"/>
                    </svg>
                  </div>
                  <div className="h3 fw-bold text-warning mb-1">
                    {appointments.filter(app => new Date(app.appointment_date) <= new Date()).length}
                  </div>
                  <div className="text-muted">Completed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Appointments List */}
          <div className="card shadow-lg card-hover" style={customStyles.card}>
            <div className="card-body p-4">
              <h4 className="fw-bold mb-4 d-flex align-items-center">
                <div 
                  className="d-inline-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #dbeafe, #cffafe)',
                    borderRadius: '10px'
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
                  </svg>
                </div>
                Appointment Details
              </h4>

              {appointments.length === 0 ? (
                <div className="text-center py-5">
                  <div className="mb-4">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto d-block text-muted opacity-50">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                      <line x1="8" y1="14" x2="16" y2="14"/>
                      <line x1="8" y1="18" x2="12" y2="18"/>
                    </svg>
                  </div>
                  <div className="h5 fw-medium text-muted mb-2">No appointments found</div>
                  <div className="text-muted">New appointments will appear here when clients book services</div>
                </div>
              ) : (
                <div className="row g-4">
                  {appointments.map((app, index) => {
                    const status = getStatusBadge(app.appointment_date);
                    return (
                      <div key={app.id} className="col-lg-6">
                        <div 
                          className="card appointment-card h-100" 
                          style={{ 
                            ...customStyles.card, 
                            borderRadius: '16px',
                            background: 'linear-gradient(135deg, #fafbfc, #f1f5f9)',
                            animationDelay: `${index * 0.1}s`
                          }}
                        >
                          <div className="card-body p-4">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                              <div className="d-flex align-items-center">
                                <div 
                                  className="d-flex align-items-center justify-content-center me-3"
                                  style={{
                                    width: '48px',
                                    height: '48px',
                                    background: 'linear-gradient(135deg, #e0e7ff, #c7d2fe)',
                                    borderRadius: '12px'
                                  }}
                                >
                                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                                    <circle cx="12" cy="7" r="4"/>
                                  </svg>
                                </div>
                                <div>
                                  <div className="fw-bold text-dark h6 mb-1">{app.name}</div>
                                  <div className="text-muted small">{app.email}</div>
                                </div>
                              </div>
                              <span className={`badge ${status.class} px-3 py-2 rounded-pill fw-medium`}>
                                {status.text}
                              </span>
                            </div>

                            <div className="d-flex align-items-center text-muted">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-2">
                                <circle cx="12" cy="12" r="10"/>
                                <polyline points="12,6 12,12 16,14"/>
                              </svg>
                              <span className="small">{formatDate(app.appointment_date)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Appointments;