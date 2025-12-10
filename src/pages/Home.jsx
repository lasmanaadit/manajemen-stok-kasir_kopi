import React, { useState, useEffect } from 'react';
import { formatCurrency } from '../services/utils';
import '../styles/App.css';

const Home = () => {
  const [dashboardData, setDashboardData] = useState({
    totalPenjualan: 2450000,
    totalPesanan: 48,
    produkTerlaris: 'Cappuccino',
    dineIn: 32,
    takeaway: 16,
    pesananHariIni: [
      {
        id: 1,
        noPesanan: '#COFF-001',
        pelanggan: 'Budi Santoso',
        items: [
          { name: 'Espresso', quantity: 1, price: 25000 },
          { name: 'Croissant', quantity: 1, price: 20000 }
        ],
        total: 45000,
        status: 'Selesai',
        tipe: 'Dine In'
      },
      {
        id: 2,
        noPesanan: '#COFF-002',
        pelanggan: 'Sari Dewi',
        items: [
          { name: 'Latte', quantity: 2, price: 30000 }
        ],
        total: 60000,
        status: 'Diproses',
        tipe: 'Take Away'
      },
      {
        id: 3,
        noPesanan: '#COFF-003',
        pelanggan: 'Andi Wijaya',
        items: [
          { name: 'Cold Brew', quantity: 1, price: 28000 },
          { name: 'Sandwich', quantity: 1, price: 47000 }
        ],
        total: 75000,
        status: 'Menunggu',
        tipe: 'Dine In'
      }
    ]
  });

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const showOrderDetail = (order) => {
    setSelectedOrder(order);
    setShowDetailModal(true);
  };

  return (
    <div className="dashboard">
      <h1>DASHBOARD</h1>
      
      <div className="metrics-container">
        <div className="metric-card">
          <div className="metric-title">Total Penjualan Hari Ini</div>
          <div className="metric-value">{formatCurrency(dashboardData.totalPenjualan)}</div>
        </div>
        <div className="metric-card">
          <div className="metric-title">Total Pesanan</div>
          <div className="metric-value">{dashboardData.totalPesanan} Pesanan</div>
        </div>
        <div className="metric-card">
          <div className="metric-title">Produk Terlaris</div>
          <div className="metric-value">{dashboardData.produkTerlaris}</div>
        </div>
        <div className="metric-card takeaway-metric">
          <div className="takeaway-item">
            <div className="takeaway-value">{dashboardData.dineIn}</div>
            <div className="takeaway-label">Dine In</div>
          </div>
          <div className="takeaway-item">
            <div className="takeaway-value">{dashboardData.takeaway}</div>
            <div className="takeaway-label">Take Away</div>
          </div>
        </div>
      </div>

      <div className="divider"></div>

      <h2>Pesanan Hari Ini</h2>
      <table>
        <thead>
          <tr>
            <th>No. Pesanan</th>
            <th>Pelanggan</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
            <th>Tipe</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {dashboardData.pesananHariIni.map((order) => (
            <tr key={order.id}>
              <td>{order.noPesanan}</td>
              <td>{order.pelanggan}</td>
              <td>{order.items.map(item => item.name).join(', ')}</td>
              <td>{formatCurrency(order.total)}</td>
              <td>
                <span className={`status-badge status-${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </td>
              <td>{order.tipe}</td>
              <td>
                <button 
                  className="detail-btn"
                  onClick={() => showOrderDetail(order)}
                >
                  Detail
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal Detail Pesanan */}
      {showDetailModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowDetailModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Detail Pesanan {selectedOrder.noPesanan}</h3>
              <button className="close-btn" onClick={() => setShowDetailModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="order-info">
                <p><strong>Pelanggan:</strong> {selectedOrder.pelanggan}</p>
                <p><strong>Tipe:</strong> {selectedOrder.tipe}</p>
                <p><strong>Status:</strong> {selectedOrder.status}</p>
              </div>
              
              <h4>Items Pesanan:</h4>
              <table className="items-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Jumlah</th>
                    <th>Harga</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.items.map((item, index) => (
                    <tr key={index}>
                      <td>{item.name}</td>
                      <td>{item.quantity}</td>
                      <td>{formatCurrency(item.price)}</td>
                      <td>{formatCurrency(item.price * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan="3"><strong>Total</strong></td>
                    <td><strong>{formatCurrency(selectedOrder.total)}</strong></td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowDetailModal(false)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;