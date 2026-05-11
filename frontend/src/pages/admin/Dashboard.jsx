import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Users, 
  TestTube, 
  Calendar, 
  FileText, 
  Settings, 
  LogOut, 
  MessageSquare, 
  TrendingUp,
  Activity,
  Clock,
  Mail,
  User
} from 'lucide-react';

function Dashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    tests: 0,
    appointments: 0,
    uploadresults: 0,
    users: 0,
    messages: 0,
  });
  const [recentMessages, setRecentMessages] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
    
    fetch('http://localhost:8000/api/admin/stats', {
      headers: { Authorization: `Bearer ${localStorage.getItem('admin_token')}` },
    })
      .then(res => res.json())
      .then(data => setStats(data));

    fetch('http://localhost:8000/api/admin/messages?limit=5', {
      headers: { Authorization: `Bearer ${localStorage.getItem('admin_token')}` },
    })
      .then(res => res.json())
      .then(data => setRecentMessages(data.messages || []));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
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
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
    },
    statCard: {
      borderRadius: '20px',
      transition: 'all 0.3s ease',
      border: 'none',
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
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
    fadeInUp: {
      animation: isVisible ? 'fadeInUp 0.6s ease-out forwards' : 'none',
      opacity: isVisible ? 1 : 0
    }
  };

  const statsConfig = [
    { 
      label: 'Patients', 
      value: stats.patients, 
      icon: Users, 
      color: 'primary',
      bgColor: 'rgba(37, 99, 235, 0.1)',
      gradient: 'linear-gradient(135deg, #dbeafe, #bfdbfe)'
    },
    { 
      label: 'Tests/Services', 
      value: stats.tests, 
      icon: TestTube, 
      color: 'success',
      bgColor: 'rgba(34, 197, 94, 0.1)',
      gradient: 'linear-gradient(135deg, #dcfce7, #bbf7d0)'
    },
    { 
      label: 'Appointments', 
      value: stats.appointments, 
      icon: Calendar, 
      color: 'info',
      bgColor: 'rgba(6, 182, 212, 0.1)',
      gradient: 'linear-gradient(135deg, #cffafe, #a7f3d0)'
    },
    { 
      label: 'Results', 
      value: stats.uploadresults, 
      icon: FileText, 
      color: 'warning',
      bgColor: 'rgba(245, 158, 11, 0.1)',
      gradient: 'linear-gradient(135deg, #fef3c7, #fde68a)'
    },
  ];

  const quickLinksConfig = [
    {
      to: '/admin/users',
      icon: Users,
      label: 'Manage Users',
      color: 'primary',
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)'
    },
    {
      to: '/admin/adservices',
      icon: TestTube,
      label: 'Tests/Services',
      color: 'success',
      gradient: 'linear-gradient(135deg, #10b981, #047857)'
    },
    {
      to: '/admin/appointments',
      icon: Calendar,
      label: 'Manage Appointments',
      color: 'info',
      gradient: 'linear-gradient(135deg, #06b6d4, #0e7490)'
    },
    {
      to: '/admin/results/upload',
      icon: FileText,
      label: 'Manage Results',
      color: 'warning',
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
    },
  ];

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
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15) !important;
        }
        
        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--gradient);
          border-radius: 20px 20px 0 0;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .stat-card:hover::before {
          opacity: 1;
        }
        
        .quick-link-btn {
          transition: all 0.3s ease;
          border: 2px solid transparent;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          position: relative;
          overflow: hidden;
        }
        
        .quick-link-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }
        
        .quick-link-btn:hover::before {
          left: 100%;
        }
        
        .quick-link-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          border-color: var(--border-color);
        }
        
        .message-item {
          transition: all 0.3s ease;
          border-radius: 12px;
          margin-bottom: 8px;
          padding: 16px;
          background: rgba(248, 250, 252, 0.8);
        }
        
        .message-item:hover {
          background: rgba(239, 246, 255, 0.8);
          transform: translateX(4px);
        }
        
        .logout-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(239, 68, 68, 0.3);
        }
        
        .floating-element {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="position-absolute w-100 h-100">
        {[...Array(10)].map((_, i) => (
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

      <div className="container py-5 position-relative" style={{ zIndex: 10 }}>
        {/* Header with Logout */}
        <div className="d-flex justify-content-between align-items-center mb-5" style={customStyles.fadeInUp}>
          <div>
            <h1 className="display-5 fw-bold mb-2" style={customStyles.gradientText}>
              Admin Dashboard
            </h1>
            <p className="fs-6 text-muted mb-0">
              <Clock size={16} className="me-2" />
              Welcome back! Here's what's happening today.
            </p>
          </div>
          
          <button
            className="btn btn-danger d-flex align-items-center logout-btn"
            onClick={handleLogout}
            style={{
              borderRadius: '12px',
              padding: '12px 24px',
              fontWeight: '600',
              transition: 'all 0.3s ease'
            }}
          >
            <LogOut size={18} className="me-2" />
            Logout
          </button>
        </div>

        {/* Stats Cards */}
        <div className="row g-4 mb-5" style={{ ...customStyles.fadeInUp, animationDelay: '0.1s' }}>
          {statsConfig.map((stat, idx) => (
            <div className="col-xl-3 col-md-6" key={idx}>
              <div
                className="card stat-card floating-element"
                style={{
                  ...customStyles.statCard,
                  '--gradient': stat.gradient,
                  animationDelay: `${idx * 0.5}s`
                }}
              >
                <div className="card-body p-4">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div 
                      className="d-flex align-items-center justify-content-center"
                      style={{
                        width: '60px',
                        height: '60px',
                        background: stat.gradient,
                        borderRadius: '16px',
                        boxShadow: `0 4px 15px ${stat.bgColor}`
                      }}
                    >
                      <stat.icon size={28} className="text-white" />
                    </div>
                    <TrendingUp size={20} className={`text-${stat.color}`} />
                  </div>
                  <h3 className="h2 fw-bold text-dark mb-1">{stat.value}</h3>
                  <p className="text-muted mb-0 fw-medium">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mb-5" style={{ ...customStyles.fadeInUp, animationDelay: '0.2s' }}>
          <div className="text-center mb-4">
            <h2 className="h3 fw-bold mb-3">Quick Actions</h2>
            <div 
              className="mx-auto"
              style={{
                width: '60px',
                height: '4px',
                background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                borderRadius: '2px'
              }}
            ></div>
          </div>
          
          <div className="row g-4">
            {quickLinksConfig.map((link, idx) => (
              <div className="col-xl-3 col-md-6" key={idx}>
                <Link
                  to={link.to}
                  className="btn quick-link-btn w-100 h-100 p-4 text-decoration-none"
                  style={{
                    borderRadius: '16px',
                    '--border-color': `var(--bs-${link.color})`,
                    minHeight: '120px'
                  }}
                >
                  <div className="d-flex flex-column align-items-center text-center">
                    <div 
                      className="d-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: '56px',
                        height: '56px',
                        background: link.gradient,
                        borderRadius: '14px',
                        boxShadow: `0 4px 15px rgba(0,0,0,0.1)`
                      }}
                    >
                      <link.icon size={26} className="text-white" />
                    </div>
                    <span className="fw-semibold text-dark">{link.label}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="card" style={{ ...customStyles.card, ...customStyles.fadeInUp, animationDelay: '0.3s' }}>
          <div className="card-body p-5">
            <div className="d-flex align-items-center mb-4">
              <div 
                className="d-flex align-items-center justify-content-center me-3"
                style={{
                  width: '48px',
                  height: '48px',
                  background: 'linear-gradient(135deg, #dbeafe, #bfdbfe)',
                  borderRadius: '12px'
                }}
              >
                <MessageSquare size={24} className="text-primary" />
              </div>
              <div>
                <h3 className="h4 fw-bold mb-1 text-primary">Recent Contact Messages</h3>
                <p className="text-muted mb-0 small">Latest inquiries from your clients</p>
              </div>
            </div>

            {recentMessages.length === 0 ? (
              <div 
                className="text-center py-5"
                style={{
                  background: 'linear-gradient(135deg, #f8fafc, #eff6ff)',
                  borderRadius: '16px'
                }}
              >
                <Activity size={48} className="text-muted mb-3" />
                <h5 className="text-muted">No recent messages</h5>
                <p className="text-muted small mb-0">New contact messages will appear here</p>
              </div>
            ) : (
              <div>
                {recentMessages.map((msg, idx) => (
                  <div key={msg.id} className="message-item">
                    <div className="d-flex align-items-start">
                      <div 
                        className="d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                        style={{
                          width: '40px',
                          height: '40px',
                          background: 'linear-gradient(135deg, #e0f2fe, #b3e5fc)',
                          borderRadius: '10px'
                        }}
                      >
                        <User size={18} className="text-info" />
                      </div>
                      <div className="flex-grow-1">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <h6 className="fw-bold mb-0 text-dark">{msg.name}</h6>
                          <small className="text-muted d-flex align-items-center">
                            <Mail size={12} className="me-1" />
                            {new Date(msg.created_at).toLocaleDateString()}
                          </small>
                        </div>
                        <p className="text-muted small mb-2">{msg.email}</p>
                        <p className="mb-0 text-dark">{msg.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;