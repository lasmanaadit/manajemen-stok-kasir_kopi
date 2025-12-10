import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ activePage, setActivePage }) => {
  const location = useLocation();

  const navItems = [
    { page: 'dashboard', icon: '🏠', text: 'Home', path: '/' },
    { page: 'belanja', icon: '🛒', text: 'Belanja', path: '/belanja' },
    { page: 'menu', icon: '☕', text: 'Menu', path: '/menu' },
    { page: 'stok', icon: '📦', text: 'Stok', path: '/stok' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-header">
        <h2>Coffee Shop</h2>
      </div>
      <ul className="nav-menu">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
                          (item.path === '/' && location.pathname === '/') ||
                          (item.page === 'menu' && location.pathname.includes('/menu')) ||
                          (item.page === 'stok' && location.pathname.includes('/stok'));
          
          return (
            <li 
              key={item.page} 
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActivePage(item.page)}
            >
              <Link to={item.path} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}>
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.text}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Sidebar;