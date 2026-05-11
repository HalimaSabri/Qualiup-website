import React, { useState } from 'react';
import { Upload, FileText, Mail, CheckCircle, AlertCircle } from 'lucide-react';

function UploadResults() {
  const [form, setForm] = useState({ email: '', test_type: '' });
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleFileChange = e => setFile(e.target.files[0]);

  const handleSubmit = async e => {
    e.preventDefault();
    setIsLoading(true);
    const token = localStorage.getItem('admin_token');
    const formData = new FormData();
    formData.append('email', form.email);
    formData.append('test_name', form.test_type);
    if (file) formData.append('file', file);

    const res = await fetch('http://localhost:8000/api/admin/upload-result', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + token
      },
      body: formData,
    });

    setIsLoading(false);
    if (res.ok) {
      setSuccess('✅ Result uploaded successfully!');
      setForm({ email: '', test_type: '' });
      setFile(null);
    } else {
      setSuccess('❌ Failed to upload result.');
    }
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
      border: 'none',
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    },
    gradientText: {
      background: 'linear-gradient(135deg, #2563eb, #0891b2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    gradientBtn: {
      background: 'linear-gradient(135deg, #2563eb, #0891b2)',
      border: 'none',
      borderRadius: '12px',
      padding: '12px 24px',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)'
    },
    animatedBg: {
      position: 'absolute',
      background: 'rgba(59, 130, 246, 0.05)',
      borderRadius: '50%',
      animation: 'pulse 3s ease-in-out infinite'
    },
    inputGroup: {
      position: 'relative',
      marginBottom: '1.5rem'
    },
    input: {
      borderRadius: '12px',
      border: '2px solid #e5e7eb',
      padding: '12px 16px 12px 48px',
      fontSize: '16px',
      transition: 'all 0.3s ease',
      background: 'rgba(255, 255, 255, 0.8)',
    },
    inputIcon: {
      position: 'absolute',
      left: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 10,
      color: '#6b7280'
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={customStyles.container}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.1; transform: scale(1.1); }
        }
        
        .gradient-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.4) !important;
        }
        
        .form-control:focus {
          border-color: #2563eb !important;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1) !important;
          background: rgba(255, 255, 255, 1) !important;
        }
        
        .form-control:hover {
          border-color: #2563eb !important;
        }
        
        .file-input:hover {
          background: rgba(37, 99, 235, 0.05) !important;
        }
        
        .success-alert {
          animation: slideInUp 0.3s ease-out;
        }
        
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .loading-btn {
          position: relative;
          overflow: hidden;
        }
        
        .loading-btn::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: loading 1.5s infinite;
        }
        
        @keyframes loading {
          0% { left: -100%; }
          100% { left: 100%; }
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
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      <div className="position-relative" style={{ width: '100%', maxWidth: '500px', zIndex: 10 }}>
        <div className="card shadow-lg" style={customStyles.card}>
          <div className="card-body p-5">
            {/* Header */}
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
                <Upload size={40} className="text-primary" />
              </div>
              <h2 className="h2 fw-bold mb-3" style={customStyles.gradientText}>
                Upload Lab Result
              </h2>
              <p className="text-muted">Upload test results for your clients securely</p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Client Email Input */}
              <div style={customStyles.inputGroup}>
                <label className="form-label fw-semibold text-dark mb-2">Client Email</label>
                <div className="position-relative">
                  <Mail size={20} style={customStyles.inputIcon} />
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter client email address"
                    required
                    style={customStyles.input}
                  />
                </div>
              </div>

              {/* Test Type Input */}
              <div style={customStyles.inputGroup}>
                <label className="form-label fw-semibold text-dark mb-2">Test Type</label>
                <div className="position-relative">
                  <FileText size={20} style={customStyles.inputIcon} />
                  <input
                    type="text"
                    className="form-control"
                    name="test_type"
                    value={form.test_type}
                    onChange={handleChange}
                    placeholder="e.g. PCR, Blood Test, Water Analysis"
                    required
                    style={customStyles.input}
                  />
                </div>
              </div>

              {/* File Upload */}
              <div style={customStyles.inputGroup}>
                <label className="form-label fw-semibold text-dark mb-2">Upload Result File</label>
                <input
                  type="file"
                  className="form-control file-input"
                  name="file"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  style={{
                    ...customStyles.input,
                    paddingLeft: '16px',
                    border: '2px dashed #e5e7eb',
                    background: 'rgba(249, 250, 251, 0.8)'
                  }}
                />
                <div className="form-text mt-2">
                  <small className="text-muted">Supported formats: PDF, JPG, JPEG, PNG</small>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`btn w-100 text-white gradient-btn ${isLoading ? 'loading-btn' : ''}`}
                style={customStyles.gradientBtn}
              >
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload size={20} className="me-2" />
                    Upload Result
                  </>
                )}
              </button>
            </form>

            {/* Success/Error Message */}
            {success && (
              <div className={`alert mt-4 text-center success-alert ${success.includes('✅') ? 'alert-success' : 'alert-danger'}`} style={{
                borderRadius: '12px',
                border: 'none',
                background: success.includes('✅') 
                  ? 'linear-gradient(135deg, #d1fae5, #ecfdf5)' 
                  : 'linear-gradient(135deg, #fee2e2, #fef2f2)',
                color: success.includes('✅') ? '#065f46' : '#dc2626',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {success.includes('✅') ? (
                  <CheckCircle size={20} className="me-2" />
                ) : (
                  <AlertCircle size={20} className="me-2" />
                )}
                {success}
              </div>
            )}

            {/* Additional Info Card */}
            <div className="card mt-4" style={{
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #f8fafc, #eff6ff)',
              border: 'none'
            }}>
              <div className="card-body p-4">
                <h5 className="h6 fw-bold mb-3 text-primary">
                  <CheckCircle size={18} className="me-2" />
                  Upload Guidelines
                </h5>
                <ul className="list-unstyled mb-0 small text-muted">
                  <li className="mb-2">✓ Ensure file is clear and readable</li>
                  <li className="mb-2">✓ Maximum file size: 10MB</li>
                  <li className="mb-0">✓ Client will receive email notification</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadResults;