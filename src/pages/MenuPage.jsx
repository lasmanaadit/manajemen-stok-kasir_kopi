import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMenuData, updateMenuItem, deleteMenuItem } from '../services/localStorage';
import { formatCurrency } from '../services/utils';

const MenuPage = () => {
  const [menuData, setMenuData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories] = useState([
    { id: 'all', name: 'Semua' },
    { id: 'espresso', name: 'Espresso' },
    { id: 'latte', name: 'Latte' },
    { id: 'special', name: 'Special' },
    { id: 'cold', name: 'Cold Drink' },
    { id: 'traditional', name: 'Tradisional' },
    { id: 'tea', name: 'Tea' }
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

  const handleDelete = (id, name) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus menu "${name}"?`)) {
      deleteMenuItem(id);
      loadMenuData();
    }
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : categoryId;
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
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
      
      {/* Grid Menu */}
      <div className="menu-grid-container">
        {filteredData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">☕</div>
            <h3>Menu tidak ditemukan</h3>
            <p>Coba kata kunci pencarian lain atau pilih kategori berbeda</p>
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
                  <img 
                    src={menu.image || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop&crop=center'} 
                    alt={menu.name} 
                  />
                  <span className="menu-category-tag">
                    {getCategoryName(menu.category)}
                  </span>
                  <div className="stock-badge">
                    Stok: 
                    <input
                      type="number"
                      min="0"
                      value={menu.stock || 0}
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
                  <span className="menu-time">Waktu: {menu.preparationTime || 5} menit</span>
                  <div className="menu-actions">
                    <Link to={`/menu/edit/${menu.id}`} className="edit-btn">
                      <span>✏️</span> Edit
                    </Link>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(menu.id, menu.name)}
                    >
                      <span>🗑️</span> Hapus
                    </button>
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

export default MenuPage;