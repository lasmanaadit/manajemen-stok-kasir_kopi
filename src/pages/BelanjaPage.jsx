import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMenuData } from '../services/localStorage';
import { formatCurrency } from '../services/utils';

const BelanjaPage = () => {
  const navigate = useNavigate();
  const [menuData, setMenuData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);

  useEffect(() => {
    loadData();
    loadCart();
  }, []);

  useEffect(() => {
    filterData();
  }, [menuData, searchTerm, selectedCategory]);

  const loadData = () => {
    const data = getMenuData();
    setMenuData(data);
  };

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    setCart(savedCart);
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

  const addToCart = (menu) => {
    const existingItem = cart.find(item => item.id === menu.id);
    
    let updatedCart;
    if (existingItem) {
      updatedCart = cart.map(item =>
        item.id === menu.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...cart, { ...menu, quantity: 1 }];
    }
    
    setCart(updatedCart);
    localStorage.setItem('shoppingCart', JSON.stringify(updatedCart));
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(id);
      return;
    }
    
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    
    setCart(updatedCart);
    localStorage.setItem('shoppingCart', JSON.stringify(updatedCart));
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem('shoppingCart', JSON.stringify(updatedCart));
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const grandTotal = subtotal + tax;
    
    return { subtotal, tax, grandTotal };
  };

  const goToPayment = () => {
    if (cart.length === 0) {
      alert('Keranjang belanja kosong!');
      return;
    }
    navigate('/pembayaran');
  };

  const totals = calculateTotals();

  return (
    <div className="shopping-container">
      <div className="menu-section">
        <div className="menu-container">
          <div className="menu-header">
            <h1>BELANJA</h1>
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
            </div>
          </div>
          
          <div className="menu-categories">
            {['all', 'espresso', 'latte', 'special', 'cold', 'traditional'].map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? 'Semua' : category}
              </button>
            ))}
          </div>
          
          <div className="menu-grid">
            {filteredData.map(menu => (
              <div className="menu-card" key={menu.id}>
                <div className="menu-image">
                  <img src={menu.image} alt={menu.name} />
                </div>
                <div className="menu-details">
                  <div className="menu-name-price">
                    <h3 className="menu-name">{menu.name}</h3>
                    <span className="menu-price">{formatCurrency(menu.price)}</span>
                  </div>
                  <p className="menu-description">{menu.description}</p>
                  <div className="menu-footer">
                    <span className="menu-time">Waktu: {menu.preparationTime} menit</span>
                    <span className="menu-stock">Stok: {menu.stock}</span>
                  </div>
                  <button 
                    className="order-btn"
                    onClick={() => addToCart(menu)}
                    disabled={menu.stock === 0}
                  >
                    {menu.stock === 0 ? 'Stok Habis' : 'Pesan Sekarang'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Keranjang Belanja */}
      <div className={`cart-section ${cart.length > 0 ? 'active' : ''}`}>
        <div className="cart-header">
          <h2>Keranjang Belanja</h2>
        </div>
        
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty-message">
              <p>Keranjang belanja Anda masih kosong</p>
              <p>Pilih menu favorit Anda untuk memulai!</p>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">{formatCurrency(item.price)}</div>
                </div>
                <div className="cart-item-controls">
                  <button 
                    className="quantity-btn decrease"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    className="quantity-input"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                    min="1"
                  />
                  <button 
                    className="quantity-btn increase"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ×
                  </button>
                </div>
                <div className="cart-item-total">
                  {formatCurrency(item.price * item.quantity)}
                </div>
              </div>
            ))
          )}
        </div>
        
        <div className="cart-summary">
          <div className="cart-total">
            <div className="total-label">Total Belanja:</div>
            <div className="total-amount">{formatCurrency(totals.subtotal)}</div>
          </div>
          <div className="cart-tax">
            <div className="tax-label">Pajak (10%):</div>
            <div className="tax-amount">{formatCurrency(totals.tax)}</div>
          </div>
          <div className="cart-grand-total">
            <div className="grand-total-label">Total Pembayaran:</div>
            <div className="grand-total-amount">{formatCurrency(totals.grandTotal)}</div>
          </div>
        </div>
        
        <button 
          className="checkout-btn"
          onClick={goToPayment}
          disabled={cart.length === 0}
        >
          <span className="checkout-icon">💳</span>
          Lanjutkan ke Pembayaran
        </button>
      </div>
    </div>
  );
};

export default BelanjaPage;