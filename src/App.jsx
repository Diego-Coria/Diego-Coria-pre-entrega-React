// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Componentes y Páginas
import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductListPage from './pages/ProductListPage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import CartPage from './pages/CartPage.jsx';

// 1. Importa los nuevos componentes
import LoginPage from './pages/LoginPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx'; 

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        {/* --- Rutas Públicas --- */}
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/product/:productId" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        
        {/* 2. Ruta pública para el Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* --- Ruta Protegida --- */}
        {}
        <Route 
          path="/checkout" 
          element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          } 
        />
        
        <Route path="*" element={<h1>Página no encontrada (404)</h1>} />
      </Routes>
    </div>
  )
}

export default App