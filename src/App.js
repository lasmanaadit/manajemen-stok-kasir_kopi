import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar.jsx';
import Home from './pages/Home';
import BelanjaPage from './pages/BelanjaPage';
import MenuPage from './pages/MenuPage';
import StokPage from './pages/StokPage';
import TambahMenu from './components/TambahMenu.jsx';
import EditMenu from './components/EditMenu';
import TambahStok from './components/TambahStok';
import EditStok from './components/EditStok';
import PembayaranPage from './pages/PembayaranPage';
import './styles/App.css';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <Router>
      <div className="app">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/belanja" element={<BelanjaPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/tambah" element={<TambahMenu />} />
            <Route path="/menu/edit/:id" element={<EditMenu />} />
            <Route path="/stok" element={<StokPage />} />
            <Route path="/stok/tambah" element={<TambahStok />} />
            <Route path="/stok/edit/:id" element={<EditStok />} />
            <Route path="/pembayaran" element={<PembayaranPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;