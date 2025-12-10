import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, generateOrderNumber } from '../services/utils';
import ModalKonfirmasi from './ModalKonfirmasi';

const Pembayaran = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [cashAmount, setCashAmount] = useState('');
  const [totals, setTotals] = useState({ subtotal: 0, tax: 0, grandTotal: 0 });
  const [change, setChange] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [transactionData, setTransactionData] = useState(null);

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    calculateTotals();
  }, [cart]);

  useEffect(() => {
    calculateChange();
  }, [cashAmount, totals.grandTotal]);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    setCart(savedCart);
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // Pajak 10%
    const grandTotal = subtotal + tax;
    
    setTotals({ subtotal, tax, grandTotal });
  };

  const calculateChange = () => {
    const cash = parseFloat(cashAmount) || 0;
    const changeAmount = cash - totals.grandTotal;
    setChange(changeAmount > 0 ? changeAmount : 0);
  };

  const handleConfirmPayment = () => {
    if (paymentMethod === 'cash') {
      if (!cashAmount || cashAmount.trim() === '') {
        alert('Harap masukkan jumlah uang yang diberikan');
        return;
      }
      
      const cash = parseFloat(cashAmount);
      if (cash < totals.grandTotal) {
        alert('Jumlah uang tidak cukup!');
        return;
      }
    }
    
    // Generate order number
    const newOrderNumber = generateOrderNumber();
    setOrderNumber(newOrderNumber);
    
    // Prepare transaction data
    const transaction = {
      orderNumber: newOrderNumber,
      items: cart,
      subtotal: totals.subtotal,
      tax: totals.tax,
      total: totals.grandTotal,
      method: paymentMethod,
      cashAmount: paymentMethod === 'cash' ? parseFloat(cashAmount) : null,
      change: paymentMethod === 'cash' ? change : null,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString('id-ID'),
      time: new Date().toLocaleTimeString('id-ID')
    };
    
    setTransactionData(transaction);
    
    // Save transaction to localStorage
    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    
    // Update dashboard data
    updateDashboardData(transaction);
    
    // Clear cart
    localStorage.removeItem('shoppingCart');
    setCart([]);
    
    // Show success modal
    setShowModal(true);
  };

  const updateDashboardData = (transaction) => {
    const dashboardData = JSON.parse(localStorage.getItem('dashboardData')) || {
      totalPenjualanHariIni: 0,
      totalPesananHariIni: 0,
      produkTerlaris: {},
      pesananHariIni: []
    };
    
    // Update total penjualan
    dashboardData.totalPenjualanHariIni += transaction.total;
    dashboardData.totalPesananHariIni += 1;
    
    // Update produk terlaris
    transaction.items.forEach(item => {
      if (!dashboardData.produkTerlaris[item.name]) {
        dashboardData.produkTerlaris[item.name] = 0;
      }
      dashboardData.produkTerlaris[item.name] += item.quantity;
    });
    
    // Add to recent orders
    dashboardData.pesananHariIni.unshift({
      id: transaction.orderNumber,
      noPesanan: transaction.orderNumber,
      pelanggan: 'Pelanggan',
      items: transaction.items,
      total: transaction.total,
      status: 'Selesai',
      tipe: 'Dine In',
      timestamp: transaction.timestamp
    });
    
    // Keep only last 10 orders
    if (dashboardData.pesananHariIni.length > 10) {
      dashboardData.pesananHariIni = dashboardData.pesananHariIni.slice(0, 10);
    }
    
    localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
  };

  const handleNewOrder = () => {
    setShowModal(false);
    navigate('/belanja');
  };

  const handlePrintReceipt = () => {
    if (!transactionData) return;
    
    const receiptContent = `
    =================================
           COFFEE SHOP RECEIPT
    =================================
    Nomor Pesanan: ${transactionData.orderNumber}
    Tanggal: ${transactionData.date}
    Waktu: ${transactionData.time}
    =================================
    
    ITEMS:
    ${transactionData.items.map(item => 
      `${item.name} x${item.quantity} = ${formatCurrency(item.price * item.quantity)}`
    ).join('\n')}
    
    =================================
    Subtotal: ${formatCurrency(transactionData.subtotal)}
    Pajak (10%): ${formatCurrency(transactionData.tax)}
    Total: ${formatCurrency(transactionData.total)}
    
    Metode Pembayaran: ${transactionData.method === 'cash' ? 'Tunai' : 'QRIS'}
    
    ${transactionData.method === 'cash' ? `
    Uang Diberikan: ${formatCurrency(transactionData.cashAmount)}
    Kembalian: ${formatCurrency(transactionData.change)}
    ` : ''}
    =================================
           TERIMA KASIH TELAH
           BERBELANJA DI
           COFFEE SHOP
    =================================
    `;
    
    alert('Struk berhasil dicetak!\n\n' + receiptContent);
  };

  return (
    <div className="payment-page-container">
      <div className="payment-header-section">
        <h1>PEMBAYARAN</h1>
        <button className="back-to-shopping-btn" onClick={() => navigate('/belanja')}>
          <span className="back-icon">←</span>
          Kembali ke Belanja
        </button>
      </div>
      
      <div className="payment-content-container">
        {/* Detail Pesanan */}
        <div className="order-summary-section">
          <h2 className="section-title">Detail Pesanan</h2>
          <div className="order-items-container">
            {cart.length === 0 ? (
              <div className="empty-order-message">
                <p>Tidak ada item dalam pesanan</p>
                <button className="back-to-shopping-btn" onClick={() => navigate('/belanja')}>
                  Kembali ke Belanja
                </button>
              </div>
            ) : (
              cart.map((item, index) => (
                <div className="order-item" key={index}>
                  <div className="item-info">
                    <span className="item-name">{item.name} x{item.quantity}</span>
                  </div>
                  <span className="item-price">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))
            )}
          </div>
          
          <div className="order-totals">
            <div className="total-row">
              <span className="total-label">Subtotal</span>
              <span className="total-value">{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="total-row">
              <span className="total-label">Pajak (10%)</span>
              <span className="total-value">{formatCurrency(totals.tax)}</span>
            </div>
            <div className="total-row grand-total">
              <span className="total-label">Total Pembayaran</span>
              <span className="total-value">{formatCurrency(totals.grandTotal)}</span>
            </div>
          </div>
        </div>
        
        {/* Pilih Metode Pembayaran */}
        <div className="payment-method-section">
          <h2 className="section-title">Pilih Metode Pembayaran</h2>
          
          <div className="payment-methods-grid">
            {/* Metode Tunai */}
            <div 
              className={`payment-method-card ${paymentMethod === 'cash' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('cash')}
            >
              <div className="payment-method-icon">💵</div>
              <div className="payment-method-details">
                <h3 className="method-name">Tunai</h3>
                <p className="method-description">Bayar dengan uang tunai di kasir</p>
              </div>
              <div className="payment-method-check">
                <div className="check-circle"></div>
              </div>
            </div>
            
            {/* Metode QRIS */}
            <div 
              className={`payment-method-card ${paymentMethod === 'qris' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('qris')}
            >
              <div className="payment-method-icon">📱</div>
              <div className="payment-method-details">
                <h3 className="method-name">QRIS</h3>
                <p className="method-description">Scan QR code untuk pembayaran digital</p>
              </div>
              <div className="payment-method-check">
                <div className="check-circle"></div>
              </div>
            </div>
          </div>
          
          {/* Form Pembayaran Tunai */}
          {paymentMethod === 'cash' && (
            <div className="cash-payment-form active">
              <div className="cash-input-group">
                <label htmlFor="cashAmount">Jumlah Uang Diberikan</label>
                <div className="cash-input-container">
                  <span className="currency-symbol">Rp</span>
                  <input
                    type="number"
                    id="cashAmount"
                    className="cash-input"
                    placeholder="0"
                    min="0"
                    step="1000"
                    value={cashAmount}
                    onChange={(e) => setCashAmount(e.target.value)}
                  />
                </div>
                {cashAmount && parseFloat(cashAmount) > 0 && (
                  <div className="cash-info">
                    <small>
                      Total yang harus dibayar: {formatCurrency(totals.grandTotal)}
                    </small>
                  </div>
                )}
              </div>
              
              {change > 0 && (
                <div className="cash-change-display">
                  <div className="change-row">
                    <span className="change-label">Kembalian</span>
                    <span className="change-value" style={{ color: '#2E7D32', fontWeight: 'bold' }}>
                      {formatCurrency(change)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {/* QRIS Display */}
          {paymentMethod === 'qris' && (
            <div className="qris-payment-display active">
              <div className="qris-code-container">
                <div className="qris-code">
                  <div className="qris-placeholder">
                    <div className="qr-pattern"></div>
                    <div className="qr-square"></div>
                    <div className="qr-square"></div>
                    <div className="qr-square"></div>
                    <div className="qr-dots">
                      {[...Array(9)].map((_, i) => (
                        <div className="qr-dot" key={i}></div>
                      ))}
                    </div>
                    <div className="qris-info">
                      <span className="qris-text">Scan QR Code</span>
                      <span className="merchant-name">Coffee Shop</span>
                    </div>
                  </div>
                </div>
                <p className="qris-instruction">
                  Scan QR code di atas menggunakan aplikasi e-wallet atau mobile banking Anda
                </p>
                <div className="qris-total">
                  <p>Total Pembayaran: <strong>{formatCurrency(totals.grandTotal)}</strong></p>
                </div>
              </div>
            </div>
          )}
          
          {/* Tombol Konfirmasi */}
          <div className="payment-actions">
            <button 
              className="confirm-payment-btn"
              onClick={handleConfirmPayment}
              disabled={
                paymentMethod === 'cash' && 
                (!cashAmount || parseFloat(cashAmount) < totals.grandTotal)
              }
            >
              <span className="confirm-icon">✓</span>
              Konfirmasi Pembayaran
            </button>
          </div>
        </div>
      </div>

      {/* Modal Sukses */}
      <ModalKonfirmasi
        show={showModal}
        onClose={() => setShowModal(false)}
        orderNumber={orderNumber}
        total={totals.grandTotal}
        paymentMethod={paymentMethod}
        cashAmount={paymentMethod === 'cash' ? parseFloat(cashAmount) : null}
        change={paymentMethod === 'cash' ? change : null}
        onNewOrder={handleNewOrder}
        onPrintReceipt={handlePrintReceipt}
      />
    </div>
  );
};

export default Pembayaran;