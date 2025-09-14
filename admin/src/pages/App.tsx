import React from 'react';
import { Link, Route, Routes, Navigate } from 'react-router-dom';
import Dashboard from './Dashboard';
import Products from './Products';
import Orders from './Orders';
import Users from './Users';
import Coupons from './Coupons';
import Banners from './Banners';

export default function App() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: 240, padding: 16, background: '#f8fafc' }}>
        <h3>ECom Admin</h3>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Link to="/">Dashboard</Link>
          <Link to="/products">Products</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/users">Users</Link>
          <Link to="/coupons">Coupons</Link>
          <Link to="/banners">Banners</Link>
        </nav>
      </aside>
      <main style={{ flex: 1, padding: 16 }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/users" element={<Users />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/banners" element={<Banners />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

