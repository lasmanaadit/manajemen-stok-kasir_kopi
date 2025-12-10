import React from 'react';
import { formatCurrency } from '../services/utils';

const ModalKonfirmasi = ({ 
  show, 
  onClose, 
  orderNumber, 
  total, 
  paymentMethod, 
  cashAmount,
  change,
  onNewOrder,
  onPrintReceipt 
}) => {
  if (!show) return null;

  const paymentMethodText = paymentMethod === 'cash' ? 'Tunai' : 'QRIS';

  return (
    <div className="payment-success-modal active">
      <div className="success-modal-content">
        <div className="success-icon">✓</div>
        <h2 className="success-title">Pembayaran Berhasil!</h2>
        <p className="success-message">
          Pesanan Anda sedang diproses. Terima kasih telah berbelanja di Coffee Shop!
        </p>
        
        <div className="order-details">
          <p>
            <strong>Nomor Pesanan:</strong> 
            <span id="orderNumber">{orderNumber || '#COFF-999'}</span>
          </p>
          <p>
            <strong>Total Pembayaran:</strong> 
            <span id="successTotal">{formatCurrency(total)}</span>
          </p>
          <p>
            <strong>Metode Pembayaran:</strong> 
            <span id="paymentMethod">{paymentMethodText}</span>
          </p>
          
          {/* Tambahan info untuk pembayaran tunai */}
          {paymentMethod === 'cash' && cashAmount && (
            <>
              <p>
                <strong>Uang Diberikan:</strong> 
                <span>{formatCurrency(cashAmount)}</span>
              </p>
              {change > 0 && (
                <p>
                  <strong>Kembalian:</strong> 
                  <span style={{ color: '#2E7D32', fontWeight: 'bold' }}>
                    {formatCurrency(change)}
                  </span>
                </p>
              )}
            </>
          )}
        </div>
        
        <div className="success-actions">
          <button className="print-receipt-btn" onClick={onPrintReceipt}>
            <span className="print-icon">🖨️</span> Cetak Struk
          </button>
          <button className="new-order-btn" onClick={onNewOrder}>
            <span className="new-icon">🛒</span> Pesan Baru
          </button>
        </div>
      </div>
    </div>
  );
};

ModalKonfirmasi.defaultProps = {
  onPrintReceipt: () => {
    alert('Fitur cetak struk akan membuka dialog print');
    // window.print(); // Uncomment untuk fungsi print sebenarnya
  },
  onNewOrder: () => window.location.href = '/belanja',
  onClose: () => {}
};

export default ModalKonfirmasi;