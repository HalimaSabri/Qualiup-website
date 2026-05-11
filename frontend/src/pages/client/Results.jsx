import React, { useEffect, useState } from 'react';
import { Download, FileText, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import Navbar from '../../components/Navbar';

function Results() {
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/my-results', {
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('client_token'),
        'Accept': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log('API response:', data);
        setResults(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch results');
        setLoading(false);
      });
  }, []);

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
    resultCard: {
      borderRadius: '16px',
      transition: 'all 0.3s ease',
      border: '2px solid #f1f5f9',
      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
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
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.1; transform: scale(1.1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        .result-card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          border-color: #2563eb;
        }
        .results-container {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .download-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(34, 197, 94, 0.3);
        }
        .loading-skeleton {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>

      <Navbar />

      <div style={customStyles.pageBackground} className="py-5">
        {/* Animated Background Elements */}
        <div className="position-absolute w-100 h-100">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              style={{
                ...customStyles.animatedBg,
                width: `${Math.random() * 120 + 40}px`,
                height: `${Math.random() * 120 + 40}px`,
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
            <div className="col-lg-10 col-xl-8">
              <div className="results-container">
                {/* Header Section */}
                <div className="text-center mb-5">
                  <div 
                    className="d-inline-flex align-items-center justify-content-center mb-4"
                    style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, #dbeafe, #cffafe)',
                      borderRadius: '20px'
                    }}
                  >
                    <FileText size={40} className="text-primary" />
                  </div>
                  <h1 className="display-5 fw-bold mb-3" style={customStyles.gradientText}>
                    Your Test Results
                  </h1>
                  <p className="fs-5 text-muted mb-4">
                    Access and download your laboratory test reports
                  </p>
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

                {/* Main Content Card */}
                <div className="card" style={customStyles.card}>
                  <div className="card-body p-5">
                    {/* Stats Header */}
                    {!loading && !error && results.length > 0 && (
                      <div className="row g-4 mb-5">
                        <div className="col-md-4">
                          <div className="text-center">
                            <div 
                              className="d-inline-flex align-items-center justify-content-center mb-2 bg-primary bg-opacity-10"
                              style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                            >
                              <FileText size={24} className="text-primary" />
                            </div>
                            <div className="h4 fw-bold text-dark mb-1">{results.length}</div>
                            <div className="text-muted small">Total Tests</div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="text-center">
                            <div 
                              className="d-inline-flex align-items-center justify-content-center mb-2 bg-success bg-opacity-10"
                              style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                            >
                              <CheckCircle size={24} className="text-success" />
                            </div>
                            <div className="h4 fw-bold text-dark mb-1">
                              {results.filter(r => r.file_path).length}
                            </div>
                            <div className="text-muted small">Completed</div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="text-center">
                            <div 
                              className="d-inline-flex align-items-center justify-content-center mb-2 bg-warning bg-opacity-10"
                              style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                            >
                              <Clock size={24} className="text-warning" />
                            </div>
                            <div className="h4 fw-bold text-dark mb-1">
                              {results.filter(r => !r.file_path).length}
                            </div>
                            <div className="text-muted small">Pending</div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Error State */}
                    {error && (
                      <div className="text-center py-5">
                        <div 
                          className="d-inline-flex align-items-center justify-content-center mb-3"
                          style={{
                            width: '64px',
                            height: '64px',
                            background: 'rgba(220, 53, 69, 0.1)',
                            borderRadius: '16px'
                          }}
                        >
                          <AlertTriangle size={32} className="text-danger" />
                        </div>
                        <div className="alert alert-danger border-0" style={{ borderRadius: '12px', background: 'rgba(220, 53, 69, 0.1)' }}>
                          <h5 className="fw-bold mb-2">Unable to Load Results</h5>
                          <p className="mb-0">{error}</p>
                        </div>
                      </div>
                    )}

                    {/* Loading State */}
                    {loading && (
                      <div className="py-4">
                        <div className="text-center mb-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                          </div>
                          <p className="text-muted mt-2">Loading your results...</p>
                        </div>
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="card mb-3" style={{ borderRadius: '12px' }}>
                            <div className="card-body">
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="loading-skeleton" style={{ width: '200px', height: '20px', borderRadius: '4px' }}></div>
                                <div className="loading-skeleton" style={{ width: '100px', height: '32px', borderRadius: '16px' }}></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && results.length === 0 && (
                      <div className="text-center py-5">
                        <div 
                          className="d-inline-flex align-items-center justify-content-center mb-4"
                          style={{
                            width: '80px',
                            height: '80px',
                            background: 'rgba(107, 114, 128, 0.1)',
                            borderRadius: '20px'
                          }}
                        >
                          <FileText size={40} className="text-muted" />
                        </div>
                        <h4 className="fw-bold text-muted mb-2">No Results Yet</h4>
                        <p className="text-muted mb-4">
                          Your test results will appear here once they're ready.
                        </p>
                        <div className="card border-2 border-dashed" style={{ borderColor: '#e5e7eb', borderRadius: '12px' }}>
                          <div className="card-body py-4">
                            <p className="text-muted mb-0">
                              <Clock size={16} className="me-2" />
                              Results are typically available within 3-5 business days
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Results List */}
                    {!loading && !error && results.length > 0 && (
                      <div className="vstack gap-3">
                        {results.map((result, index) => (
                          <div 
                            key={result.id} 
                            className="card result-card-hover"
                            style={{
                              ...customStyles.resultCard,
                              animationDelay: `${index * 0.1}s`
                            }}
                          >
                            <div className="card-body p-4">
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center">
                                  <div 
                                    className="d-inline-flex align-items-center justify-content-center me-3"
                                    style={{
                                      width: '48px',
                                      height: '48px',
                                      background: result.file_path 
                                        ? 'rgba(34, 197, 94, 0.1)' 
                                        : 'rgba(251, 191, 36, 0.1)',
                                      borderRadius: '12px'
                                    }}
                                  >
                                    {result.file_path ? (
                                      <CheckCircle size={24} className="text-success" />
                                    ) : (
                                      <Clock size={24} className="text-warning" />
                                    )}
                                  </div>
                                  <div>
                                    <h5 className="fw-bold mb-1 text-capitalize">
                                      {result.test_name}
                                    </h5>
                                    <p className="text-muted mb-0 small">
                                      {result.file_path ? 'Report ready for download' : 'Processing in progress'}
                                    </p>
                                  </div>
                                </div>
                                
                                <div>
                                  {result.file_path ? (
                                    <a
                                      href={`http://localhost:8000/storage/${result.file_path.trim()}`}
                                      className="btn btn-success download-btn d-flex align-items-center fw-semibold"
                                      style={{
                                        borderRadius: '12px',
                                        padding: '12px 24px',
                                        transition: 'all 0.3s ease'
                                      }}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <Download size={16} className="me-2" />
                                      Download
                                    </a>
                                  ) : (
                                    <span 
                                      className="badge bg-warning bg-opacity-20 text-warning px-3 py-2 d-flex align-items-center fw-medium"
                                      style={{ borderRadius: '12px', fontSize: '14px' }}
                                    >
                                      <Clock size={14} className="me-1" />
                                      Pending
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Help Section */}
                {!loading && !error && results.length > 0 && (
                  <div className="card mt-4 border-0" style={{ background: 'rgba(255, 255, 255, 0.7)', borderRadius: '16px', backdropFilter: 'blur(10px)' }}>
                    <div className="card-body p-4">
                      <div className="row g-3 text-center">
                        <div className="col-md-6">
                          <div className="text-muted small">
                            <i className="bi bi-info-circle me-1"></i>
                            Need help with your results? <a href="#" className="text-decoration-none fw-semibold" style={{ color: '#2563eb' }}>Contact Support</a>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="text-muted small">
                            <i className="bi bi-download me-1"></i>
                            All reports are available as PDF downloads
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Results;