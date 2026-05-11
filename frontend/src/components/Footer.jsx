import React from 'react';

function Footer() {
  return (
    <footer
      className="text-white text-center py-4 mt-5"
      style={{
        backgroundColor: '#35374B',
        boxShadow: '0 -2px 8px rgba(29, 26, 26, 0.2)',
        fontSize: '0.95rem',
        letterSpacing: '0.5px',
        transition: 'all 0.3s ease-in-out',
      }}
    >
      © {new Date().getFullYear()} Qualiup Lab. All rights reserved.
    </footer>
  );
}

export default Footer;
