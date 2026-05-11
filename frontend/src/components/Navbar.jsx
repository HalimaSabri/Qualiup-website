import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const isClientLoggedIn = !!localStorage.getItem('client_token');

  const handleLogout = () => {
    localStorage.removeItem('client_token');
    navigate('/login');
  };

  return (
    <nav
      style={{
        background: '#35374B',
        borderBottom: '1px solid #d2e3d9',
        padding: '12px 0',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <div className="container d-flex justify-content-between align-items-center">
        {/* Logo */}
        <Link
          to="/"
          className="fw-bold"
          style={{
            fontSize: '1.6rem',
            color: '#ffffff',
            textDecoration: 'none',
            letterSpacing: '1px',
          }}
        >
          Qualiup
        </Link>

        {/* Nav Links */}
        <ul className="d-flex list-unstyled mb-0 gap-4 align-items-center">
          <li><Link className="text-white text-decoration-none fw-medium" to="/">Home</Link></li>
          <li><Link className="text-white text-decoration-none fw-medium" to="/services">Services</Link></li>

          {!isClientLoggedIn && (
            <>
              <li><Link className="text-white text-decoration-none fw-medium" to="/admin/login">Admin</Link></li>
              <li><Link className="text-white text-decoration-none fw-medium" to="/login">Login</Link></li>
            </>
          )}

          {isClientLoggedIn && (
            <>
              <li><Link className="text-white text-decoration-none fw-medium" to="/book">Booking</Link></li>
              <li><Link className="text-white text-decoration-none fw-medium" to="/results">Results</Link></li>
              <li>
                <button
                  onClick={handleLogout}
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#000000',
                    border: 'none',
                    padding: '6px 16px',
                    borderRadius: '999px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease-in-out',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#e0e0e0';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                  }}
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
