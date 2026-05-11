// Home.tsx
import React, { useState, useEffect } from 'react';
import { ChevronRight, Award, Users, Globe, CheckCircle, Mail, Phone, MapPin, Clock } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Contact from './Contact'; // 💡 Assure-toi que ce chemin est correct

function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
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
    gradientBg: {
      background: 'linear-gradient(135deg, #2563eb, #0891b2)'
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
    animatedBg: {
      position: 'absolute',
      background: 'rgba(59, 130, 246, 0.05)',
      borderRadius: '50%',
      animation: 'pulse 3s ease-in-out infinite'
    }
  };

  return (
    <div className="min-vh-100 bg-white">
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
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .nav-link:hover {
          color: #2563eb !important;
        }
        .scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          width: 30px;
          height: 50px;
          border: 2px solid #6b7280;
          border-radius: 25px;
          animation: bounce 2s infinite;
        }
        .scroll-indicator::before {
          content: '';
          position: absolute;
          top: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 12px;
          background: #6b7280;
          border-radius: 2px;
          animation: pulse 2s infinite;
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
          40% { transform: translateX(-50%) translateY(-10px); }
          60% { transform: translateX(-50%) translateY(-5px); }
        }
      `}</style>

      <Navbar />

  {/* Hero Section */}
      <section style={customStyles.hero} className="d-flex align-items-center">
        {/* Animated Background Elements */}
        <div className="position-absolute w-100 h-100">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              style={{
                ...customStyles.animatedBg,
                width: `${Math.random() * 200 + 50}px`,
                height: `${Math.random() * 200 + 50}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        <div className="container position-relative" style={{ zIndex: 10, marginTop: '-150px' }}>
          <div className="row align-items-center">
            {/* Text Side */}
            <div className="col-lg-6 mb-5 mb-lg-0">
              <div style={customStyles.fadeInUp}>
                <div className="d-inline-flex align-items-center bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill mb-4">
                  <Award className="me-2" size={16} />
                  <span className="fw-medium">ISO 17025 Certified</span>
                </div>
                
                <h1 className="display-2 fw-bold mb-4">
                  Welcome to{' '}
                  <span style={customStyles.gradientText}>Qualiup</span>
                </h1>
                
                <p className="fs-5 text-muted mb-5 lh-lg">
                  Your trusted partner in laboratory testing, quality control, and regulatory compliance.
                  Raising standards across Morocco and beyond since 2014.
                </p>

                <div className="d-flex flex-column flex-sm-row gap-3">
                  
                  
                  <a
                    href="#about"
                    className="btn btn-lg btn-outline-primary fw-semibold d-flex align-items-center justify-content-center"
                    style={{ borderRadius: '12px', padding: '12px 32px' }}
                  >
                    Learn More
                    <ChevronRight className="ms-2" size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Image Side */}
            <div className="col-lg-6">
              <div style={{ ...customStyles.fadeInUp, animationDelay: '0.2s' }}>
                <div className="position-relative">
                  <div className="card shadow-lg card-hover" style={customStyles.card}>
                    <div className="card-body p-5">
                      <div className="text-center">
                        <div 
                          className="d-inline-flex align-items-center justify-content-center mb-4"
                          style={{
                            width: '80px',
                            height: '80px',
                            background: 'linear-gradient(135deg, #dbeafe, #cffafe)',
                            borderRadius: '20px'
                          }}
                        >
                          <Award size={40} className="text-primary" />
                        </div>
                        <h3 className="h2 fw-bold mb-3">Laboratory Excellence</h3>
                        <p className="text-muted fs-5">ISO 17025 Certified Testing</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator"></div>
      </section>
{/* Stats Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row g-4 py-5">
            {[
              { number: "10+", label: "Years Experience", icon: Clock, color: "primary" },
              { number: "5000+", label: "Tests Completed", icon: CheckCircle, color: "success" },
              { number: "200+", label: "Satisfied Clients", icon: Users, color: "info" },
              { number: "6", label: "Industry Sectors", icon: Globe, color: "warning" }
            ].map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="text-center">
                  <div 
                    className={`d-inline-flex align-items-center justify-content-center mb-3 bg-${stat.color} bg-opacity-10`}
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '16px'
                    }}
                  >
                    <stat.icon size={32} className={`text-${stat.color}`} />
                  </div>
                  <div className="h2 fw-bold text-dark mb-1">{stat.number}</div>
                  <div className="text-muted fw-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
        {/* About Section */}
      <section id="about" className="py-5" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-4">About Qualiup</h2>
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

          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="pe-lg-4">
                <p className="fs-5 text-muted mb-4 lh-lg">
                  At <strong className="text-primary">Qualiup</strong>, we are committed to raising the standards of quality, safety, and performance across Morocco and beyond. Since 2014, we've specialized in laboratory analysis, consulting, auditing, and training for multiple sectors.
                </p>
                
                <div className="row g-3 mb-4">
                  {[
                    "Agro-food",
                    "Water & Environment", 
                    "Cosmetics",
                    "Pharmaceuticals",
                    "Textiles",
                    "Hospitality"
                  ].map((sector, index) => (
                    <div key={index} className="col-6">
                      <div className="d-flex align-items-center">
                        <CheckCircle size={20} className="text-success me-2" />
                        <span className="fw-medium">{sector}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="card" style={customStyles.card}>
                  <div className="card-body p-4">
                    <h4 className="h5 fw-bold mb-3">Our Certifications</h4>
                    <div className="d-flex flex-wrap gap-2">
                      <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">ISO 17025</span>
                      <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill">ONSSA Approved</span>
                      <span className="badge bg-info bg-opacity-10 text-info px-3 py-2 rounded-pill">International Recognition</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card shadow-lg card-hover" style={customStyles.card}>
                <div className="card-body p-5">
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
                      <Award size={40} className="text-primary" />
                    </div>
                    <h3 className="h3 fw-bold mb-3">Quality Excellence</h3>
                    <p className="text-muted">Reliable, fast, and certified results you can trust</p>
                  </div>
                  
                  <div className="row g-3">
                    <div className="col-4 text-center">
                      <div className="h4 fw-bold text-primary mb-1">Fast</div>
                      <div className="small text-muted">Quick Results</div>
                    </div>
                    <div className="col-4 text-center">
                      <div className="h4 fw-bold text-success mb-1">Reliable</div>
                      <div className="small text-muted">Accurate Testing</div>
                    </div>
                    <div className="col-4 text-center">
                      <div className="h4 fw-bold text-info mb-1">Certified</div>
                      <div className="small text-muted">ISO Standards</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold mb-4">Get in Touch</h2>
            <p className="fs-5 text-muted mx-auto" style={{ maxWidth: '600px' }}>
              Ready to ensure quality and compliance? Let's discuss your laboratory testing needs.
            </p>
            <div 
              className="mx-auto mt-4"
              style={{
                width: '80px',
                height: '4px',
                background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                borderRadius: '2px'
              }}
            ></div>
          </div>

          <div className="row g-5">
            {/* Contact Info */}
            <div className="col-lg-6">
              <div className="card mb-4" style={{ ...customStyles.card, background: 'linear-gradient(135deg, #eff6ff, #ecfdf5)' }}>
                <div className="card-body p-4">
                  <h3 className="h4 fw-bold mb-4">Contact Information</h3>
                  <div className="d-flex align-items-center mb-4">
                    <div 
                      className="d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '48px',
                        height: '48px',
                        background: 'rgba(59, 130, 246, 0.1)',
                        borderRadius: '12px'
                      }}
                    >
                      <Mail size={24} className="text-primary" />
                    </div>
                    <div>
                      <div className="fw-medium">Email</div>
                      <div className="text-muted">info@qualiup.com</div>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-center mb-4">
                    <div 
                      className="d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '48px',
                        height: '48px',
                        background: 'rgba(34, 197, 94, 0.1)',
                        borderRadius: '12px'
                      }}
                    >
                      <Phone size={24} className="text-success" />
                    </div>
                    <div>
                      <div className="fw-medium">Phone</div>
                      <div className="text-muted">+212 711 965 947</div>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-center">
                    <div 
                      className="d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '48px',
                        height: '48px',
                        background: 'rgba(168, 85, 247, 0.1)',
                        borderRadius: '12px'
                      }}
                    >
                      <MapPin size={24} className="text-info" />
                    </div>
                    <div>
                      <div className="fw-medium">Location</div>
                      <div className="text-muted">Morocco</div>
                    </div>
                  </div>
                </div>
              </div>

                

              <div className="card" style={{ ...customStyles.card, background: 'linear-gradient(135deg, #f8fafc, #eff6ff)' }}>
                <div className="card-body p-4">
                  <h4 className="h5 fw-bold mb-3">Why Choose Qualiup?</h4>
                   <div className="vstack gap-2">
                    {[
                      "ISO 17025 Certified Laboratory",
                      "ONSSA Approved Services",
                      "10+ Years of Experience",
                      "Fast & Reliable Results",
                      "Expert Consultation"
                    ].map((feature, index) => (
                      <div key={index} className="d-flex align-items-center">
                        <CheckCircle size={20} className="text-success me-2" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
                

            {/* Contact Form */}
            <div className="col-lg-6">
              <div className="card shadow-lg" style={customStyles.card}>
                <div className="card-body p-4">
                  <Contact /> {/* ✅ Ton composant Contact est ici exactement comme tu veux */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
