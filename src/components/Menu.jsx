import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMenuData, updateMenuItem } from '../services/localStorage';
import { formatCurrency } from '../services/utils';

const Menu = () => {
  const [menuData, setMenuData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories] = useState([
    'all', 'espresso', 'latte', 'special', 'cold', 'traditional', 'tea'
  ]);

  useEffect(() => {
    loadMenuData();
  }, []);

  useEffect(() => {
    filterData();
  }, [menuData, searchTerm, selectedCategory]);

  const loadMenuData = () => {
    const data = getMenuData();
    setMenuData(data);
  };

  const filterData = () => {
    let filtered = menuData;
    
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    
    setFilteredData(filtered);
  };

  const handleStockChange = (id, newStock) => {
    if (newStock < 0) return;
    
    const updatedData = menuData.map(item => {
      if (item.id === id) {
        return { ...item, stock: parseInt(newStock) };
      }
      return item;
    });
    
    setMenuData(updatedData);
    updateMenuItem(id, { stock: parseInt(newStock) });
  };

  const getCategoryName = (category) => {
    const names = {
      'espresso': 'Espresso',
      'latte': 'Latte',
      'special': 'Special',
      'cold': 'Cold Drink',
      'traditional': 'Tradisional',
      'tea': 'Tea'
    };
    return names[category] || category;
  };

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1>MENU KOPI</h1>
        <div className="header-actions">
          <div className="search-container">
            <input 
              type="text" 
              className="search-input" 
              placeholder="Cari menu kopi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <Link to="/menu/tambah" className="add-button">
            <span className="plus-icon">+</span>
            <span>Tambah Menu</span>
          </Link>
        </div>
      </div>
      
      {/* Kategori Menu */}
      <div className="menu-categories">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? 'Semua' : getCategoryName(category)}
          </button>
        ))}
      </div>
      
      {/* Grid Menu */}
      <div className="menu-grid-container">
        {filteredData.length === 0 ? (
          <div className="empty-state">
            <p>Menu tidak ditemukan</p>
            <Link to="/menu/tambah" className="add-button">
              <span className="plus-icon">+</span>
              <span>Tambah Menu Baru</span>
            </Link>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredData.map((menu) => (
              <div className="menu-card" key={menu.id}>
                <div className="menu-image">
                  <img src={menu.image || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop&crop=center'} 
                       alt={menu.name} />
                  <div className="stock-badge">
                    Stok: 
                    <input
                      type="number"
                      min="0"
                      value={menu.stock}
                      onChange={(e) => handleStockChange(menu.id, e.target.value)}
                      className="stock-input-small"
                    />
                  </div>
                </div>
                <div className="menu-details">
                  <div className="menu-header-info">
                    <h3 className="menu-name">{menu.name}</h3>
                    <span className="menu-price">{formatCurrency(menu.price)}</span>
                  </div>
                  <p className="menu-description">{menu.description}</p>
                  <span className="menu-time">Waktu: {menu.preparationTime} menit</span>
                  <div className="menu-actions">
                    <Link to={`/menu/edit/${menu.id}`} className="edit-btn">
                      <span>✏️</span> Edit
                    </Link>
                    <span className="menu-category-tag">{getCategoryName(menu.category)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;