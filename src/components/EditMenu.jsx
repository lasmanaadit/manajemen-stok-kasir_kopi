import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getMenuData, updateMenuItem } from '../services/localStorage';

const EditMenu = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    preparationTime: '',
    stock: '',
    image: '',
    ingredients: [{ name: '', quantity: '', unit: 'unit' }]
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMenuData();
  }, [id]);

  const loadMenuData = () => {
    const data = getMenuData();
    const menu = data.find(item => item.id === parseInt(id));
    
    if (menu) {
      setFormData({
        name: menu.name || '',
        category: menu.category || '',
        price: menu.price || '',
        description: menu.description || '',
        preparationTime: menu.preparationTime || '',
        stock: menu.stock || '',
        image: menu.image || '',
        ingredients: menu.ingredients || [{ name: '', quantity: '', unit: 'unit' }]
      });
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...formData.ingredients];
    updatedIngredients[index][field] = value;
    setFormData(prev => ({
      ...prev,
      ingredients: updatedIngredients
    }));
  };

  const addIngredient = () => {
    setFormData(prev => ({
      ...prev,
      ingredients: [...prev.ingredients, { name: '', quantity: '', unit: 'unit' }]
    }));
  };

  const removeIngredient = (index) => {
    if (formData.ingredients.length > 1) {
      const updatedIngredients = formData.ingredients.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        ingredients: updatedIngredients
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Nama menu wajib diisi';
    if (!formData.category) newErrors.category = 'Kategori wajib dipilih';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Harga harus lebih dari 0';
    if (!formData.description.trim()) newErrors.description = 'Deskripsi wajib diisi';
    if (!formData.preparationTime || formData.preparationTime <= 0) 
      newErrors.preparationTime = 'Waktu persiapan harus lebih dari 0';
    if (!formData.stock || formData.stock < 0) newErrors.stock = 'Stok tidak valid';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const updatedMenu = {
      ...formData,
      id: parseInt(id),
      price: parseInt(formData.price),
      stock: parseInt(formData.stock),
      preparationTime: parseInt(formData.preparationTime),
      updatedAt: new Date().toISOString()
    };
    
    updateMenuItem(parseInt(id), updatedMenu);
    alert('Menu berhasil diperbarui!');
    navigate('/menu');
  };

  if (loading) {
    return (
      <div className="add-menu-container">
        <div className="loading">Memuat data...</div>
      </div>
    );
  }

  return (
    <div className="add-menu-container">
      <div className="add-menu-header">
        <h1>EDIT MENU</h1>
        <Link to="/menu" className="back-button">
          <span className="back-icon">←</span>
          Kembali ke Daftar Menu
        </Link>
      </div>
      
      <div className="menu-form-container">
        <form id="editMenuForm" onSubmit={handleSubmit}>
          {/* Informasi Dasar */}
          <div className="form-section">
            <h2 className="form-section-title">
              <span className="icon">📝</span>
              Informasi Dasar
            </h2>
            
            <div className="form-group">
              <label htmlFor="menuName">Nama Menu</label>
              <input
                type="text"
                id="menuName"
                name="name"
                className="form-input"
                placeholder="Contoh: Espresso, Cappuccino, Latte"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="menuCategory">Kategori</label>
                <select
                  id="menuCategory"
                  name="category"
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Pilih kategori</option>
                  <option value="espresso">Espresso</option>
                  <option value="latte">Latte</option>
                  <option value="special">Special</option>
                  <option value="cold">Cold Drink</option>
                  <option value="traditional">Tradisional</option>
                  <option value="tea">Tea</option>
                </select>
                {errors.category && <span className="error-text">{errors.category}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="menuPrice">Harga (Rp)</label>
                <input
                  type="number"
                  id="menuPrice"
                  name="price"
                  className="form-input"
                  placeholder="25000"
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                />
                {errors.price && <span className="error-text">{errors.price}</span>}
              </div>
            </div>
          </div>
          
          {/* Deskripsi Menu */}
          <div className="form-section">
            <h2 className="form-section-title">
              <span className="icon">📄</span>
              Deskripsi Menu
            </h2>
            
            <div className="form-group">
              <label htmlFor="menuDescription">Deskripsi Menu</label>
              <textarea
                id="menuDescription"
                name="description"
                className="form-textarea"
                placeholder="Deskripsikan menu ini secara detail"
                rows="4"
                value={formData.description}
                onChange={handleChange}
              />
              {errors.description && <span className="error-text">{errors.description}</span>}
            </div>
          </div>
          
          {/* Informasi Tambahan */}
          <div className="form-section">
            <h2 className="form-section-title">
              <span className="icon">⏱️</span>
              Informasi Tambahan
            </h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="preparationTime">Waktu Persiapan (menit)</label>
                <input
                  type="number"
                  id="preparationTime"
                  name="preparationTime"
                  className="form-input"
                  placeholder="5"
                  min="1"
                  value={formData.preparationTime}
                  onChange={handleChange}
                />
                {errors.preparationTime && <span className="error-text">{errors.preparationTime}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="initialStock">Stok</label>
                <input
                  type="number"
                  id="initialStock"
                  name="stock"
                  className="form-input"
                  placeholder="50"
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                />
                {errors.stock && <span className="error-text">{errors.stock}</span>}
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="menuImage">URL Gambar Menu (Opsional)</label>
              <input
                type="text"
                id="menuImage"
                name="image"
                className="form-input"
                placeholder="https://images.unsplash.com/photo-..."
                value={formData.image}
                onChange={handleChange}
              />
            </div>
          </div>
          
          {/* Bahan yang Dibutuhkan */}
          <div className="form-section">
            <h2 className="form-section-title">
              <span className="icon">📦</span>
              Bahan yang Dibutuhkan
            </h2>
            
            <div className="ingredients-container">
              {formData.ingredients.map((ingredient, index) => (
                <div className="ingredient-item" key={index}>
                  <div className="ingredient-row">
                    <div className="form-group" style={{ flex: 2 }}>
                      <label>Nama Bahan</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Contoh: Kopi Arabika"
                        value={ingredient.name}
                        onChange={(e) => handleIngredientChange(index, 'name', e.target.value)}
                      />
                    </div>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label>Jumlah</label>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="1"
                        min="0"
                        value={ingredient.quantity}
                        onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value)}
                      />
                    </div>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label>Satuan</label>
                      <select
                        className="form-select"
                        value={ingredient.unit}
                        onChange={(e) => handleIngredientChange(index, 'unit', e.target.value)}
                      >
                        <option value="unit">Unit</option>
                        <option value="gram">Gram</option>
                        <option value="ml">ml</option>
                        <option value="sendok">Sendok</option>
                      </select>
                    </div>
                    {formData.ingredients.length > 1 && (
                      <button
                        type="button"
                        className="remove-ingredient-btn"
                        onClick={() => removeIngredient(index)}
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>
              ))}
              
              <button type="button" className="add-ingredient-btn" onClick={addIngredient}>
                <span className="plus-icon">+</span>
                Tambah Bahan Lain
              </button>
            </div>
          </div>
          
          {/* Actions */}
          <div className="form-actions">
            <Link to="/menu" className="cancel-btn">
              Batal
            </Link>
            <button type="submit" className="save-btn">
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditMenu;