import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getStockData, updateStockItem } from '../services/localStorage';

const EditStok = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    unit: '',
    code: '',
    supplier: '',
    location: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStockData();
  }, [id]);

  const loadStockData = () => {
    const data = getStockData();
    const stock = data.find(item => item.id === parseInt(id));
    
    if (stock) {
      setFormData({
        name: stock.name || '',
        category: stock.category || '',
        quantity: stock.quantity || '',
        unit: stock.unit || '',
        code: stock.code || '',
        supplier: stock.supplier || '',
        location: stock.location || '',
        notes: stock.notes || ''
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

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Nama bahan baku wajib diisi';
    if (!formData.category) newErrors.category = 'Kategori wajib dipilih';
    if (!formData.quantity || formData.quantity < 0) newErrors.quantity = 'Jumlah stok tidak valid';
    if (!formData.unit) newErrors.unit = 'Satuan wajib dipilih';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    const updatedStock = {
      ...formData,
      id: parseInt(id),
      quantity: parseInt(formData.quantity),
      updatedAt: new Date().toISOString()
    };
    
    updateStockItem(parseInt(id), updatedStock);
    alert('Bahan baku berhasil diperbarui!');
    navigate('/stok');
  };

  if (loading) {
    return (
      <div className="add-stock-container">
        <div className="loading">Memuat data...</div>
      </div>
    );
  }

  return (
    <div className="add-stock-container">
      <div className="add-stock-header">
        <h1>EDIT STOK</h1>
        <Link to="/stok" className="back-button">
          <span className="back-icon">←</span>
          Kembali ke Daftar Stok
        </Link>
      </div>
      
      <div className="stock-form-container">
        <form id="editStockForm" onSubmit={handleSubmit}>
          {/* Informasi Dasar */}
          <div className="form-section">
            <h2 className="form-section-title">
              <span className="icon">📝</span>
              Informasi Dasar
            </h2>
            
            <div className="form-group">
              <label htmlFor="itemName">Nama Bahan Baku</label>
              <input
                type="text"
                id="itemName"
                name="name"
                className="form-input"
                placeholder="Contoh: Kopi Arabika, Susu Full Cream, Gula Aren"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="itemCategory">Kategori</label>
                <select
                  id="itemCategory"
                  name="category"
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Pilih kategori</option>
                  <option value="biji kopi">Biji Kopi</option>
                  <option value="susu">Susu & Krimer</option>
                  <option value="pemanis">Pemanis</option>
                  <option value="topping">Topping</option>
                  <option value="teh">Teh</option>
                  <option value="sirup">Sirup & Sauce</option>
                  <option value="rempah">Rempah</option>
                  <option value="roti">Roti & Kue</option>
                  <option value="telur">Telur & Dairy</option>
                  <option value="tepung">Tepung & Bahan Kue</option>
                </select>
                {errors.category && <span className="error-text">{errors.category}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="itemCode">Kode Bahan (Opsional)</label>
                <input
                  type="text"
                  id="itemCode"
                  name="code"
                  className="form-input"
                  placeholder="Contoh: KA001, SF002"
                  value={formData.code}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          
          {/* Informasi Stok */}
          <div className="form-section">
            <h2 className="form-section-title">
              <span className="icon">📊</span>
              Informasi Stok
            </h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="currentStock">Jumlah Stok</label>
                <input
                  type="number"
                  id="currentStock"
                  name="quantity"
                  className="form-input"
                  placeholder="0"
                  min="0"
                  value={formData.quantity}
                  onChange={handleChange}
                />
                {errors.quantity && <span className="error-text">{errors.quantity}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="stockUnit">Satuan</label>
                <select
                  id="stockUnit"
                  name="unit"
                  className="form-select"
                  value={formData.unit}
                  onChange={handleChange}
                >
                  <option value="">Pilih satuan</option>
                  <option value="kg">Kilogram (Kg)</option>
                  <option value="gram">Gram (g)</option>
                  <option value="liter">Liter (L)</option>
                  <option value="ml">Mililiter (ml)</option>
                  <option value="unit">Unit</option>
                  <option value="pcs">Pieces (Pcs)</option>
                  <option value="pack">Pack</option>
                </select>
                {errors.unit && <span className="error-text">{errors.unit}</span>}
              </div>
            </div>
          </div>
          
          {/* Informasi Tambahan */}
          <div className="form-section">
            <h2 className="form-section-title">
              <span className="icon">ℹ️</span>
              Informasi Tambahan
            </h2>
            
            <div className="form-group">
              <label htmlFor="supplier">Supplier (Opsional)</label>
              <input
                type="text"
                id="supplier"
                name="supplier"
                className="form-input"
                placeholder="Nama supplier atau pemasok"
                value={formData.supplier}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="location">Lokasi Penyimpanan (Opsional)</label>
              <input
                type="text"
                id="location"
                name="location"
                className="form-input"
                placeholder="Contoh: Rak A1, Lemari Dingin, Gudang"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="notes">Catatan (Opsional)</label>
              <textarea
                id="notes"
                name="notes"
                className="form-textarea"
                placeholder="Tambahkan catatan khusus tentang bahan baku ini"
                rows="4"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>
          </div>
          
          {/* Actions */}
          <div className="form-actions">
            <Link to="/stok" className="cancel-btn">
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

export default EditStok;