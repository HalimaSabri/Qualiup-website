import React, { useEffect, useState } from 'react';
import UserOriginChart from '../../components/UserOriginChart';

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const usersPerPage = 5;

  useEffect(() => {
    setIsVisible(true);
    fetch('http://localhost:8000/api/admin/users', {
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('admin_token'),
        'Accept': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch users');
        setLoading(false);
      });
  }, []);

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      fetch(`http://localhost:8000/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': 'Bearer ' + localStorage.getItem('admin_token'),
          'Accept': 'application/json'
        }
      })
        .then(res => {
          if (res.ok) setUsers(users.filter(user => user.id !== id));
          else alert('Failed to delete user');
        });
    }
  };

  const handleView = (user) => {
    alert(`User Info:\nName: ${user.name}\nEmail: ${user.email}`);
    // You can replace this with a modal or a details page
  };

  const customStyles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)',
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
      background: 'rgba(59, 130, 246, 0.03)',
      borderRadius: '50%',
      animation: 'pulse 4s ease-in-out infinite'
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
        .table-hover tbody tr:hover {
          background-color: rgba(37, 99, 235, 0.05);
          transform: translateY(-2px);
          transition: all 0.2s ease;
        }
        .btn {
          border-radius: 8px;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .btn-info {
          background: linear-gradient(135deg, #0ea5e9, #06b6d4);
          border: none;
        }
        .btn-info:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(6, 182, 212, 0.3);
        }
        .btn-danger {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          border: none;
        }
        .btn-danger:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
        }
        .page-link {
          border-radius: 8px !important;
          border: none;
          margin: 0 2px;
          color: #6b7280;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .page-item.active .page-link {
          background: linear-gradient(135deg, #2563eb, #0891b2);
          border: none;
          color: white;
        }
        .page-link:hover {
          background-color: #eff6ff;
          color: #2563eb;
          transform: translateY(-1px);
        }
        .table {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        .table thead th {
          background: linear-gradient(135deg, #2563eb, #0891b2);
          color: white;
          border: none;
          font-weight: 600;
          padding: 16px;
        }
        .table tbody td {
          padding: 16px;
          vertical-align: middle;
          border-color: #f1f5f9;
        }
        .alert {
          border-radius: 12px;
          border: none;
          animation: fadeInUp 0.4s ease-out forwards;
        }
        .spinner-border {
          color: #2563eb;
        }
        .stats-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }
        .stats-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
      `}</style>

      <div style={customStyles.container} className="py-5">
        {/* Animated Background Elements */}
        <div className="position-absolute w-100 h-100">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              style={{
                ...customStyles.animatedBg,
                width: `${Math.random() * 100 + 50}px`,
                height: `${Math.random() * 100 + 50}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${4 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>

        <div className="container position-relative" style={{ zIndex: 10 }}>
          {/* Header Section */}
          <div className="text-center mb-5" style={customStyles.fadeInUp}>
            <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill mb-3">
              <i className="bi bi-people me-2"></i>
              <span className="fw-medium">User Management</span>
            </div>
            <h2 className="display-5 fw-bold mb-3" style={customStyles.gradientText}>
              Manage Users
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
          </div>

          {/* Stats Cards */}
          <div className="row g-4 mb-5" style={{ ...customStyles.fadeInUp, animationDelay: '0.1s' }}>
            <div className="col-md-4">
              <div className="stats-card p-4 text-center">
                <div className="d-inline-flex align-items-center justify-content-center mb-3"
                     style={{
                       width: '50px',
                       height: '50px',
                       background: 'linear-gradient(135deg, #dbeafe, #cffafe)',
                       borderRadius: '12px'
                     }}>
                  <i className="bi bi-people text-primary" style={{ fontSize: '24px' }}></i>
                </div>
                <div className="h4 fw-bold text-dark mb-1">{users.length}</div>
                <div className="text-muted fw-medium">Total Users</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stats-card p-4 text-center">
                <div className="d-inline-flex align-items-center justify-content-center mb-3"
                     style={{
                       width: '50px',
                       height: '50px',
                       background: 'linear-gradient(135deg, #dcfce7, #bbf7d0)',
                       borderRadius: '12px'
                     }}>
                  <i className="bi bi-person-check text-success" style={{ fontSize: '24px' }}></i>
                </div>
                <div className="h4 fw-bold text-dark mb-1">{currentUsers.length}</div>
                <div className="text-muted fw-medium">Showing</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stats-card p-4 text-center">
                <div className="d-inline-flex align-items-center justify-content-center mb-3"
                     style={{
                       width: '50px',
                       height: '50px',
                       background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                       borderRadius: '12px'
                     }}>
                  <i className="bi bi-file-earmark-text text-warning" style={{ fontSize: '24px' }}></i>
                </div>
                <div className="h4 fw-bold text-dark mb-1">{totalPages}</div>
                <div className="text-muted fw-medium">Total Pages</div>
              </div>
            </div>
          </div>
<UserOriginChart users={users} />
          {/* Main Content Card */}
          <div className="card shadow-lg border-0" style={{ ...customStyles.card, ...customStyles.fadeInUp, animationDelay: '0.2s' }}>
            <div className="card-body p-0">
              {error && (
                <div className="m-4">
                  <div className="alert alert-danger py-3">
                    <i className="bi bi-exclamation-circle me-2"></i>
                    {error}
                  </div>
                </div>
              )}

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border mb-3" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <div className="text-muted">Loading users...</div>
                </div>
              ) : (
                <>
                  <div className="table-responsive">
                    <table className="table table-hover mb-0">
                      <thead>
                        <tr>
                          <th>
                            <i className="bi bi-hash me-2"></i>
                            ID
                          </th>
                          <th>
                            <i className="bi bi-person me-2"></i>
                            Name
                          </th>
                          <th>
                            <i className="bi bi-envelope me-2"></i>
                            Email
                          </th>
                          <th style={{ minWidth: 180 }}>
                            <i className="bi bi-gear me-2"></i>
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentUsers.map(user => (
                          <tr key={user.id}>
                            <td>
                              <span className="badge bg-primary bg-opacity-10 text-primary px-2 py-1 rounded-pill">
                                {user.id}
                              </span>
                            </td>
                            <td className="fw-medium">{user.name}</td>
                            <td className="text-muted">{user.email}</td>
                            <td>
                              <div className="d-flex gap-2">
                                <button 
                                  className="btn btn-info btn-sm" 
                                  onClick={() => handleView(user)}
                                  title="View User Details"
                                >
                                  <i className="bi bi-eye me-1"></i>
                                  View
                                </button>
                                <button 
                                  className="btn btn-danger btn-sm" 
                                  onClick={() => handleDelete(user.id)}
                                  title="Delete User"
                                >
                                  <i className="bi bi-trash me-1"></i>
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {currentUsers.length === 0 && !loading && (
                          <tr>
                            <td colSpan="4" className="text-center py-5 text-muted">
                              <i className="bi bi-inbox" style={{ fontSize: '48px' }}></i>
                              <div className="mt-3">No users found</div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="p-4 bg-light bg-opacity-50">
                      <nav className="d-flex justify-content-center">
                        <ul className="pagination mb-0">
                          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                            <button 
                              className="page-link" 
                              onClick={() => setCurrentPage(currentPage - 1)}
                              disabled={currentPage === 1}
                            >
                              <i className="bi bi-chevron-left"></i>
                            </button>
                          </li>
                          {[...Array(totalPages)].map((_, idx) => (
                            <li key={idx} className={`page-item ${currentPage === idx + 1 ? 'active' : ''}`}>
                              <button className="page-link" onClick={() => setCurrentPage(idx + 1)}>
                                {idx + 1}
                              </button>
                            </li>
                          ))}
                          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                            <button 
                              className="page-link" 
                              onClick={() => setCurrentPage(currentPage + 1)}
                              disabled={currentPage === totalPages}
                            >
                              <i className="bi bi-chevron-right"></i>
                            </button>
                          </li>
                        </ul>
                      </nav>
                      <div className="text-center mt-3 text-muted small">
                        Showing {indexOfFirstUser + 1} to {Math.min(indexOfLastUser, users.length)} of {users.length} users
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ManageUsers;