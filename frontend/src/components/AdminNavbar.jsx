import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AdminNavbar() {
  const navigate = useNavigate();

 const handleLogout = () => {
  localStorage.removeItem('admin_token');
  navigate('/'); // or navigate('/admin/login');
};

  return (
    <nav style={{ background: '#222', color: '#fff', padding: '1rem' }}>
      <Link to="/admin/dashboard" style={{ color: '#fff', marginRight: '1rem' }}>Dashboard</Link>
      <Link to="/admin/appointments" style={{ color: '#fff', marginRight: '1rem' }}>Appointments</Link>
      <Link to="/admin/upload-results" style={{ color: '#fff', marginRight: '1rem' }}>Upload Results</Link>
      <button onClick={handleLogout} style={{ marginLeft: '1rem' }}>Logout</button>
    </nav>
  );
}

export default AdminNavbar;