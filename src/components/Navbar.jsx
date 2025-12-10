import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [activePage, setActivePage] = useState('dashboard');

  // Update active page based on location
  React.useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/dashboard') {
      setActivePage('dashboard');
    } else if (path.startsWith('/belanja') || path.startsWith('/pembayaran')) {
      setActivePage('belanja');
    } else if (path.startsWith('/menu')) {
      setActivePage('menu');
    } else if (path.startsWith('/stok')) {
      setActivePage('stok');
    }
  }, [location]);

  const navItems = [
    { 
      page: 'dashboard', 
      icon: '🏠', 
      text: 'Home', 
      path: '/',
      description: 'Dashboard utama'
    },
    { 
      page: 'belanja', 
      icon: '🛒', 
      text: 'Belanja', 
      path: '/belanja',
      description: 'Pesan menu kopi'
    },
    { 
      page: 'menu', 
      icon: '☕', 
      text: 'Menu', 
      path: '/menu',
      description: 'Kelola menu kopi'
    },
    { 
      page: 'stok', 
      icon: '📦', 
      text: 'Stok', 
      path: '/stok',
      description: 'Kelola bahan baku'
    },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-header">
        <h2>Coffee Shop</h2>
        <div className="navbar-subtitle">Point of Sale System</div>
      </div>
      <ul className="nav-menu">
        {navItems.map((item) => {
          const isActive = activePage === item.page;
          
          return (
            <li 
              key={item.page} 
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActivePage(item.page)}
              title={item.description}
            >
              <Link 
                to={item.path} 
                className="nav-link"
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.text}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      
      {/* Informasi Toko */}
      <div className="store-info">
        <div className="store-hours">
          <h4>Jam Operasional</h4>
          <p>08:00 - 22:00 WIB</p>
        </div>
        <div className="store-contact">
          <h4>Kontak</h4>
          <p>0812-3456-7890</p>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;