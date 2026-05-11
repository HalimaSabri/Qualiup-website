import React, { useEffect, useState } from 'react';

function AdServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({ name: '', price: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch services on mount and after changes
  useEffect(() => {
    fetch('http://localhost:8000/api/admin/adservices', {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
      }
    })
      .then(res => res.json())
      .then(data => setServices(data.services || []))
      .catch(() => setError('Failed to fetch services'));
  }, [success]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const url = editingId
      ? `http://localhost:8000/api/admin/adservices/${editingId}`
      : 'http://localhost:8000/api/admin/adservices';
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(editingId ? 'Service updated!' : 'Service added!');
        setForm({ name: '', price: '' });
        setEditingId(null);
      } else {
        setError(data.message || 'Operation failed');
      }
    } catch {
      setError('Network error');
    }
  };

  const handleEdit = service => {
    setForm({ name: service.name, price: service.price });
    setEditingId(service.id);
  };

  const handleDelete = async id => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      const res = await fetch(`http://localhost:8000/api/admin/adservices/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`
        }
      });
      if (res.ok) {
        setSuccess('Service deleted!');
      } else {
        setError('Delete failed');
      }
    } catch {
      setError('Network error');
    }
  };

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
    gradientBg: {
      background: 'linear-gradient(135deg, #2563eb, #0891b2)'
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

  return (
    <div style={customStyles.hero}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.1; transform: scale(1.1); }
        }
        .gradient-btn {
          background: linear-gradient(135deg, #2563eb, #0891b2);
          border: none;
          transition: all 0.3s ease;
        }
        .gradient-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
          background: linear-gradient(135deg, #1d4ed8, #0e7490);
        }
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .form-control:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 0.2rem rgba(37, 99, 235, 0.25);
        }
        .table-hover tbody tr:hover {
          background-color: rgba(37, 99, 235, 0.05);
        }
        .btn-edit {
          background: linear-gradient(135deg, #0ea5e9, #06b6d4);
          border: none;
          color: white;
        }
        .btn-edit:hover {
          background: linear-gradient(135deg, #0284c7, #0891b2);
          transform: translateY(-1px);
          color: white;
        }
        .btn-delete {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          border: none;
          color: white;
        }
        .btn-delete:hover {
          background: linear-gradient(135deg, #dc2626, #b91c1c);
          transform: translateY(-1px);
          color: white;
        }
        .alert-success {
          background: linear-gradient(135deg, #ecfdf5, #d1fae5);
          border: 1px solid #10b981;
          color: #065f46;
        }
        .alert-danger {
          background: linear-gradient(135deg, #fef2f2, #fecaca);
          border: 1px solid #ef4444;
          color: #7f1d1d;
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="position-absolute w-100 h-100">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            style={{
              ...customStyles.animatedBg,
              width: `${Math.random() * 150 + 30}px`,
              height: `${Math.random() * 150 + 30}px`,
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
          <div className="card shadow-lg card-hover" style={customStyles.card}>
            <div className="card-body p-5">
              {/* Header */}
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold mb-4">
                  Manage Lab{' '}
                  <span style={customStyles.gradientText}>Services</span>
                </h2>
                <div 
                  className="mx-auto"
                  style={{
                    width: '80px',
                    height: '4px',
                    background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                    borderRadius: '2px'
                  }}
                ></div>
                <p className="text-muted mt-3 fs-5">Add, edit, and manage your laboratory services</p>
              </div>

              {/* Alerts */}
              {error && (
                <div className="alert alert-danger rounded-pill px-4 py-3 mb-4">
                  <strong>Error:</strong> {error}
                </div>
              )}
              {success && (
                <div className="alert alert-success rounded-pill px-4 py-3 mb-4">
                  <strong>Success:</strong> {success}
                </div>
              )}

              {/* Form */}
              <div className="card mb-5" style={{ 
                ...customStyles.card, 
                background: 'linear-gradient(135deg, #f8fafc, #eff6ff)',
                borderRadius: '16px'
              }}>
                <div className="card-body p-4">
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3 align-items-center">
                      <div className="col-sm-5">
                        <input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Service Name"
                          required
                          className="form-control form-control-lg"
                          style={{ borderRadius: '12px', border: '2px solid #e5e7eb' }}
                        />
                      </div>
                      <div className="col-sm-4">
                        <input
                          name="price"
                          value={form.price}
                          onChange={handleChange}
                          placeholder="Price (MAD)"
                          type="number"
                          min="0"
                          required
                          className="form-control form-control-lg"
                          style={{ borderRadius: '12px', border: '2px solid #e5e7eb' }}
                        />
                      </div>
                      <div className="col-sm-3 d-flex gap-2">
                        <button
                          type="submit"
                          className="btn btn-lg gradient-btn text-white fw-semibold flex-fill"
                          style={{ borderRadius: '12px' }}
                        >
                          {editingId ? 'Update' : 'Add Service'}
                        </button>
                        {editingId && (
                          <button
                            type="button"
                            className="btn btn-outline-secondary btn-lg"
                            style={{ borderRadius: '12px' }}
                            onClick={() => {
                              setEditingId(null);
                              setForm({ name: '', price: '' });
                            }}
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Table */}
              <div className="card" style={{ ...customStyles.card, borderRadius: '16px' }}>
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
                        <path d="M9 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-4"/>
                        <path d="M12 3v8"/>
                        <path d="M8 7l4-4 4 4"/>
                      </svg>
                    </div>
                    Services List ({services.length} total)
                  </h4>
                  
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead>
                        <tr style={{ background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)' }}>
                          <th className="fw-bold text-dark py-3" style={{ borderRadius: '12px 0 0 12px', border: 'none' }}>Service Name</th>
                          <th className="fw-bold text-dark py-3" style={{ border: 'none' }}>Price</th>
                          <th className="fw-bold text-dark py-3 text-center" style={{ borderRadius: '0 12px 12px 0', border: 'none', width: '180px' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {services.map(service => (
                          <tr key={service.id}>
                            <td className="py-3">
                              <div className="fw-medium text-dark">{service.name}</div>
                            </td>
                            <td className="py-3">
                              <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-medium">
                                {service.price} MAD
                              </span>
                            </td>
                            <td className="py-3">
                              <div className="d-flex justify-content-center gap-2">
                                <button
                                  className="btn btn-sm btn-edit px-3 py-2 fw-medium"
                                  style={{ borderRadius: '8px' }}
                                  onClick={() => handleEdit(service)}
                                >
                                  Edit
                                </button>
                                <button
                                  className="btn btn-sm btn-delete px-3 py-2 fw-medium"
                                  style={{ borderRadius: '8px' }}
                                  onClick={() => handleDelete(service.id)}
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {services.length === 0 && (
                          <tr>
                            <td colSpan="3" className="text-center py-5">
                              <div className="text-muted">
                                <div className="mb-3">
                                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="mx-auto d-block opacity-50">
                                    <circle cx="12" cy="12" r="10"/>
                                    <path d="M12 6v6l4 2"/>
                                  </svg>
                                </div>
                                <div className="fs-5 fw-medium">No services found</div>
                                <div className="small">Add your first service using the form above</div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdServices;