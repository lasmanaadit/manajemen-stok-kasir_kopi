import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStockData, updateStockItem, deleteStockItem } from '../services/localStorage';

const StokPage = () => {
  const [stockData, setStockData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState(['all']);

  useEffect(() => {
    loadStockData();
  }, []);

  useEffect(() => {
    filterData();
  }, [stockData, searchTerm, selectedCategory]);

  const loadStockData = () => {
    const data = getStockData();
    setStockData(data);
    
    // Ekstrak kategori unik
    const uniqueCategories = ['all', ...new Set(data.map(item => item.category))];
    setCategories(uniqueCategories);
  };

  const filterData = () => {
    let filtered = stockData;
    
    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.code && item.code.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    
    setFilteredData(filtered);
  };

  const handleStockChange = (id, newQuantity) => {
    if (newQuantity < 0) return;
    
    const updatedData = stockData.map(item => {
      if (item.id === id) {
        return { ...item, quantity: parseInt(newQuantity) };
      }
      return item;
    });
    
    setStockData(updatedData);
    updateStockItem(id, { quantity: parseInt(newQuantity) });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus bahan baku "${name}"?`)) {
      deleteStockItem(id);
      loadStockData();
    }
  };

  const getStockStatus = (quantity) => {
    if (quantity === 0) return { status: "critical", text: "Habis", class: "status-critical" };
    if (quantity <= 5) return { status: "critical", text: "Kritis", class: "status-critical" };
    if (quantity <= 10) return { status: "low", text: "Hampir Habis", class: "status-low" };
    return { status: "available", text: "Tersedia", class: "status-available" };
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'biji kopi': '☕',
      'susu': '🥛',
      'pemanis': '🍯',
      'topping': '🍫',
      'teh': '🍵',
      'sirup': '🧃',
      'krimer': '🥤',
      'cream': '🧁',
      'bubuk': '🫙',
      'rempah': '🌿',
      'keju': '🧀',
      'roti': '🍞',
      'lemak': '🧈',
      'telur': '🥚',
      'tepung': '🌾'
    };
    return icons[category] || '📦';
  };

  return (
    <div className="stock-container">
      <div className="stock-header">
        <h1>STOK BAHAN BAKU</h1>
        <div className="header-actions">
          <div className="search-container">
            <input 
              type="text" 
              className="search-input" 
              placeholder="Cari bahan baku..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <Link to="/stok/tambah" className="add-button">
            <span className="plus-icon">+</span>
            <span>Tambah Stok</span>
          </Link>
        </div>
      </div>

      {/* Filter Kategori */}
      <div className="filter-categories">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category === 'all' ? 'Semua' : category}
          </button>
        ))}
      </div>

      {/* Grid Stok */}
      <div className="stock-grid-container">
        {filteredData.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>Tidak ada bahan baku ditemukan</h3>
            <p>Coba ubah kata kunci pencarian atau filter kategori</p>
            <Link to="/stok/tambah" className="add-button">
              <span className="plus-icon">+</span>
              <span>Tambah Bahan Baku Baru</span>
            </Link>
          </div>
        ) : (
          <div className="stock-grid">
            {filteredData.map((item) => {
              const status = getStockStatus(item.quantity);
              const icon = getCategoryIcon(item.category);
              
              return (
                <div className="stock-card" key={item.id}>
                  <div className="stock-icon">{icon}</div>
                  <div className="stock-details">
                    <div className="stock-category">{item.category}</div>
                    <h3 className="stock-name">{item.name}</h3>
                    
                    <div className="stock-info">
                      <div className="stock-quantity">
                        <input
                          type="number"
                          min="0"
                          value={item.quantity}
                          onChange={(e) => handleStockChange(item.id, e.target.value)}
                          className="stock-input"
                        />
                        <span className="quantity-unit">{item.unit}</span>
                      </div>
                      <span className={`stock-status ${status.class}`}>
                        {status.text}
                      </span>
                    </div>
                    
                    <div className="stock-actions">
                      <Link to={`/stok/edit/${item.id}`} className="action-btn edit-btn">
                        <span>✏️</span> Edit
                      </Link>
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(item.id, item.name)}
                      >
                        <span>🗑️</span> Hapus
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default StokPage;