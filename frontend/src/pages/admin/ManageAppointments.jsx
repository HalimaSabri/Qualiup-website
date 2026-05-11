import React, { useEffect, useState } from 'react';
import { Search, Calendar, Clock, User, Mail, Eye, Check, Trash2 } from 'lucide-react';

function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [testTypes, setTestTypes] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Fetch appointments
  useEffect(() => {
    fetch('http://localhost:8000/api/admin/appointments', {
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('admin_token'),
        'Accept': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => setAppointments(data))
      .catch(() => setError('Failed to fetch appointments'));
  }, []);

  // Fetch test types
  useEffect(() => {
    fetch('http://localhost:8000/api/lab-services', {
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => setTestTypes(data))
      .catch(err => console.error('Failed to fetch test types', err));
  }, []);

  // Filter/sort logic
  let filtered = appointments.filter(app =>
    (!search || app.user?.name?.toLowerCase().includes(search.toLowerCase()) || app.user?.email?.toLowerCase().includes(search.toLowerCase())) &&
    (!filterType || app.test_type === filterType)
  );

  if (sortField) {
    filtered = [...filtered].sort((a, b) => {
      if (sortOrder === 'asc') {
        return a[sortField] > b[sortField] ? 1 : -1;
      } else {
        return a[sortField] < b[sortField] ? 1 : -1;
      }
    });
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this appointment?')) {
      fetch(`http://localhost:8000/api/admin/appointments/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': 'Bearer ' + localStorage.getItem('admin_token'),
          'Accept': 'application/json'
        }
      })
        .then(res => {
          if (res.ok) setAppointments(appointments.filter(app => app.id !== id));
          else alert('Failed to delete');
        });
    }
  };

  const handleMarkCompleted = (id) => {
    fetch(`http://localhost:8000/api/admin/appointments/${id}/complete`, {
      method: 'PATCH',
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('admin_token'),
        'Accept': 'application/json'
      }
    })
      .then(res => res.json())
      .then(() => {
        setAppointments(appointments.map(app =>
          app.id === id ? { ...app, status: 'completed' } : app
        ));
      });
  };

  const customStyles = {
    container: {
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
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    },
    fadeInUp: {
      animation: isVisible ? 'fadeInUp 0.6s ease-out forwards' : 'none',
      opacity: isVisible ? 1 : 0
    },
    animatedBg: {
      position: 'absolute',
      background: 'rgba(59, 130, 246, 0.05)',
      borderRadius: '50%',
      animation: 'pulse 3s ease-in-out infinite'
    }
  };

  return (
    <div style={customStyles.container}>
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
        .table-custom tbody tr:hover {
          background: rgba(37, 99, 235, 0.02);
          transform: scale(1.01);
          transition: all 0.2s ease;
        }
        .btn-action {
          transition: all 0.2s ease;
          border-radius: 8px;
          font-weight: 500;
        }
        .btn-action:hover {
          transform: translateY(-1px);
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="position-absolute w-100 h-100">
        {[...Array(8)].map((_, i) => (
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

      <div
        className="container position-relative"
        style={{
          paddingTop: '80px',
          paddingBottom: '60px',
          zIndex: 10
        }}
      >
        <div style={customStyles.fadeInUp}>
          {/* Header */}
          <div className="text-center mb-5">
            <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill mb-4">
              <Calendar className="me-2" size={16} />
              <span className="fw-medium">Admin Panel</span>
            </div>
            
            <h1 className="display-4 fw-bold mb-4">
              <span style={customStyles.gradientText}>Manage Appointments</span>
            </h1>
            
            <div 
              className="mx-auto"
              style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                borderRadius: '2px'
              }}
            ></div>
          </div>

          {/* Main Card */}
          <div className="card shadow-lg card-hover" style={customStyles.card}>
            <div className="card-body p-5">
              {error && (
                <div className="alert alert-danger d-flex align-items-center mb-4" style={{ borderRadius: '12px' }}>
                  <div>{error}</div>
                </div>
              )}

              {/* Search and Sort Section */}
              <div className="row g-4 mb-5">
                <div className="col-lg-8">
                  <div className="position-relative">
                    <Search 
                      className="position-absolute text-muted" 
                      size={20} 
                      style={{ top: '50%', left: '15px', transform: 'translateY(-50%)' }}
                    />
                    <input
                      type="text"
                      className="form-control form-control-lg ps-5"
                      placeholder="Search by client name or email..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      style={{
                        borderRadius: '12px',
                        border: '2px solid #e5e7eb',
                        fontSize: '16px'
                      }}
                    />
                  </div>
                </div>
                <div className="col-lg-4">
                  <select
                    className="form-select form-select-lg"
                    value={sortField}
                    onChange={e => setSortField(e.target.value)}
                    style={{
                      borderRadius: '12px',
                      border: '2px solid #e5e7eb',
                      fontSize: '16px'
                    }}
                  >
                    <option value="">Sort By</option>
                    <option value="time">Time</option>
                    <option value="date">Date</option>
                  </select>
                </div>
              </div>

              {/* Appointments Table */}
              <div className="table-responsive">
                <table className="table table-hover table-custom align-middle">
                  <thead style={{ background: 'linear-gradient(135deg, #f8fafc, #eff6ff)' }}>
                    <tr>
                      <th style={{ borderRadius: '12px 0 0 0', padding: '16px', fontWeight: '600' }}>ID</th>
                      <th style={{ padding: '16px', fontWeight: '600' }}>
                        <div className="d-flex align-items-center">
                          <User size={16} className="me-2 text-primary" />
                          Client
                        </div>
                      </th>
                      <th style={{ padding: '16px', fontWeight: '600' }}>
                        <div className="d-flex align-items-center">
                          <Mail size={16} className="me-2 text-success" />
                          Email
                        </div>
                      </th>
                      <th style={{ padding: '16px', fontWeight: '600' }}>
                        <div className="d-flex align-items-center">
                          <Calendar size={16} className="me-2 text-info" />
                          Date
                        </div>
                      </th>
                      <th style={{ padding: '16px', fontWeight: '600' }}>
                        <div className="d-flex align-items-center">
                          <Clock size={16} className="me-2 text-warning" />
                          Time
                        </div>
                      </th>
                      <th style={{ padding: '16px', fontWeight: '600' }}>Test Type</th>
                      <th style={{ padding: '16px', fontWeight: '600' }}>Status</th>
                      <th style={{ borderRadius: '0 12px 0 0', padding: '16px', fontWeight: '600', minWidth: '220px' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((app, index) => (
                      <tr key={app.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '16px', fontWeight: '600', color: '#6b7280' }}>{app.id}</td>
                        <td style={{ padding: '16px', fontWeight: '500' }}>{app.user?.name || 'N/A'}</td>
                        <td style={{ padding: '16px', color: '#6b7280' }}>{app.user?.email || 'N/A'}</td>
                        <td style={{ padding: '16px', fontWeight: '500' }}>{app.date}</td>
                        <td style={{ padding: '16px', fontWeight: '500' }}>{app.time}</td>
                        <td style={{ padding: '16px' }}>
                          <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
                            {app.test_type}
                          </span>
                        </td>
                        <td style={{ padding: '16px' }}>
                          <span className={`badge px-3 py-2 rounded-pill ${
                            app.status === 'completed' 
                              ? 'bg-success bg-opacity-10 text-success' 
                              : 'bg-warning bg-opacity-10 text-warning'
                          }`}>
                            {app.status || 'pending'}
                          </span>
                        </td>
                        <td style={{ padding: '16px' }}>
                          <div className="d-flex gap-2 flex-wrap">
                            <button
                              className="btn btn-outline-info btn-sm btn-action d-flex align-items-center"
                              onClick={() => alert(JSON.stringify(app, null, 2))}
                            >
                              <Eye size={14} className="me-1" />
                              View
                            </button>
                            <button
                              className="btn btn-outline-success btn-sm btn-action d-flex align-items-center"
                              onClick={() => handleMarkCompleted(app.id)}
                              disabled={app.status === 'completed'}
                            >
                              <Check size={14} className="me-1" />
                              Complete
                            </button>
                            <button
                              className="btn btn-outline-danger btn-sm btn-action d-flex align-items-center"
                              onClick={() => handleDelete(app.id)}
                            >
                              <Trash2 size={14} className="me-1" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan="8" className="text-center text-muted py-5">
                          <div className="d-flex flex-column align-items-center">
                            <Calendar size={48} className="text-muted mb-3" />
                            <h5 className="text-muted">No appointments found</h5>
                            <p className="text-muted mb-0">Try adjusting your search criteria</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Stats Summary */}
              {filtered.length > 0 && (
                <div className="row g-4 mt-4">
                  <div className="col-6 col-md-3">
                    <div className="text-center p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #dbeafe, #cffafe)' }}>
                      <div className="h5 fw-bold text-primary mb-1">{filtered.length}</div>
                      <div className="text-muted fw-medium small">Total</div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="text-center p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #dcfce7, #f0fdf4)' }}>
                      <div className="h5 fw-bold text-success mb-1">
                        {filtered.filter(app => app.status === 'completed').length}
                      </div>
                      <div className="text-muted fw-medium small">Completed</div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="text-center p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #fef3c7, #fffbeb)' }}>
                      <div className="h5 fw-bold text-warning mb-1">
                        {filtered.filter(app => app.status !== 'completed').length}
                      </div>
                      <div className="text-muted fw-medium small">Pending</div>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="text-center p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #e0e7ff, #f0f9ff)' }}>
                      <div className="h5 fw-bold text-info mb-1">
                        {new Set(filtered.map(app => app.test_type)).size}
                      </div>
                      <div className="text-muted fw-medium small">Test Types</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageAppointments;