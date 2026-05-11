import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';

function Services() {
  const [services, setServices] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/api/adservices')
      .then(res => res.json())
      .then(data => setServices(Array.isArray(data.services) ? data.services : []))
      .catch(() => setError('Failed to load services'));
  }, []);

  const customStyles = {
    hero: {
      minHeight: '40vh',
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
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
    },
    tableCard: {
      borderRadius: '16px',
      border: 'none',
      overflow: 'hidden'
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
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.1; transform: scale(1.1); }
        }
        
        .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 50px rgba(0,0,0,0.15);
        }
        
        .table-modern {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }
        
        .table-modern thead th {
          background: linear-gradient(135deg, #2563eb, #0891b2);
          color: white;
          font-weight: 600;
          border: none;
          padding: 1rem;
        }
        
        .table-modern tbody tr {
          transition: all 0.2s ease;
        }
        
        .table-modern tbody tr:hover {
          background-color: #f8fafc;
          transform: scale(1.01);
        }
        
        .table-modern tbody td {
          padding: 1rem;
          border: none;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .price-badge {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-weight: 600;
          display: inline-block;
        }
        
        .service-name {
          font-weight: 600;
          color: #1e293b;
          font-size: 1.1rem;
        }
        
        .animate-fadeIn {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        
        .loading-shimmer {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>

      <Navbar />
      
      {/* Hero Section */}
      <section style={customStyles.hero} className="d-flex align-items-center">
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

        <div className="container position-relative" style={{ zIndex: 10, paddingTop: '10px' }}>
          <div className="text-center animate-fadeIn">
            <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill mb-4">
              <span className="me-2">🧪</span>
              <span className="fw-medium">Laboratory Services</span>
            </div>
            
            <h1 className="display-4 fw-bold mb-4">
              Our{' '}
              <span style={customStyles.gradientText}>Services</span>
            </h1>
            
            <p className="fs-5 text-muted mb-0 mx-auto" style={{ maxWidth: '600px' }}>
              Comprehensive laboratory testing services with competitive pricing and certified quality standards.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <div className="container my-5" style={{ fontFamily: "'Segoe UI', sans-serif" }}>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card shadow-lg border-0 card-hover animate-fadeIn" style={customStyles.card}>
              <div className="card-body p-5">
                <div className="text-center mb-5">
                  <h2 className="fw-bold mb-3" style={customStyles.gradientText}>
                    🧪 Available Lab Services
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

                {error && (
                  <div className="alert alert-danger border-0 shadow-sm animate-fadeIn" style={{ borderRadius: '12px' }}>
                    <div className="d-flex align-items-center">
                      <span className="me-2">⚠️</span>
                      <strong>{error}</strong>
                    </div>
                  </div>
                )}

                {services.length === 0 && !error ? (
                  <div className="text-center py-5">
                    <div className="mb-4">
                      <div 
                        className="d-inline-flex align-items-center justify-content-center mb-3"
                        style={{
                          width: '80px',
                          height: '80px',
                          background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
                          borderRadius: '20px'
                        }}
                      >
                        <span style={{ fontSize: '2rem' }}>🔬</span>
                      </div>
                      <h4 className="text-muted mb-2">Loading Services...</h4>
                      <p className="text-muted">Please wait while we fetch our available services.</p>
                    </div>
                    
                    {/* Loading skeleton */}
                    <div className="table-responsive">
                      <div className="card table-modern">
                        <div className="p-4">
                          {[...Array(3)].map((_, i) => (
                            <div key={i} className="d-flex justify-content-between align-items-center mb-3">
                              <div className="loading-shimmer" style={{ height: '20px', width: '200px', borderRadius: '4px' }}></div>
                              <div className="loading-shimmer" style={{ height: '20px', width: '80px', borderRadius: '4px' }}></div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : services.length > 0 ? (
                  <div className="table-responsive animate-fadeIn">
                    <div className="card table-modern">
                      <table className="table table-modern mb-0">
                        <thead>
                          <tr>
                            <th className="text-start">Service Name</th>
                            <th className="text-center">Price (DH)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {services.map((service, index) => (
                            <tr key={service.id} style={{ animationDelay: `${index * 0.1}s` }} className="animate-fadeIn">
                              <td>
                                <div className="d-flex align-items-center">
                                  <div 
                                    className="d-flex align-items-center justify-content-center me-3"
                                    style={{
                                      width: '40px',
                                      height: '40px',
                                      background: `linear-gradient(135deg, ${index % 2 === 0 ? '#dbeafe, #bfdbfe' : '#d1fae5, #a7f3d0'})`,
                                      borderRadius: '10px'
                                    }}
                                  >
                                    <span style={{ fontSize: '1.2rem' }}>
                                      {index % 4 === 0 ? '🧪' : index % 4 === 1 ? '🔬' : index % 4 === 2 ? '⚗️' : '🩺'}
                                    </span>
                                  </div>
                                  <span className="service-name text-capitalize">{service.name}</span>
                                </div>
                              </td>
                              <td className="text-center">
                                <span className="price-badge">
                                  {service.price} DH
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    
                    {/* Stats footer */}
                    <div className="row mt-4 g-4">
                      <div className="col-md-4">
                        <div className="text-center p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #eff6ff, #dbeafe)' }}>
                          <div className="h4 fw-bold text-primary mb-1">{services.length}</div>
                          <div className="text-muted small">Total Services</div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="text-center p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)' }}>
                          <div className="h4 fw-bold text-success mb-1">ISO 17025</div>
                          <div className="text-muted small">Certified</div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="text-center p-3 rounded-3" style={{ background: 'linear-gradient(135deg, #fef7ed, #fed7aa)' }}>
                          <div className="h4 fw-bold text-warning mb-1">24-48h</div>
                          <div className="text-muted small">Turnaround</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* Call to Action */}
                <div className="text-center mt-5">
                  <div className="card border-0" style={{ background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)', borderRadius: '16px' }}>
                    <div className="card-body p-4">
                      <h5 className="fw-bold mb-3">Need a Custom Analysis?</h5>
                      <p className="text-muted mb-3">
                        Don't see the service you need? Contact us for custom laboratory analysis and testing solutions.
                      </p>
                      <button 
                        className="btn btn-lg text-white fw-semibold"
                        style={{
                          background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                          border: 'none',
                          borderRadius: '12px',
                          padding: '12px 32px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={(e) => {
                          e.target.style.transform = 'translateY(-2px)';
                          e.target.style.boxShadow = '0 10px 25px rgba(37, 99, 235, 0.3)';
                        }}
                        onMouseOut={(e) => {
                          e.target.style.transform = 'translateY(0)';
                          e.target.style.boxShadow = 'none';
                        }}
                      >
                        Contact Us
                      </button>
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

export default Services;