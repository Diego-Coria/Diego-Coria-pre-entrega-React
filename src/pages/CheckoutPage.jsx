// src/pages/CheckoutPage.jsx

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/'); // Lo enviamos al Home después de salir
    };

    return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
            <h1>Página de Checkout</h1>
            <h2 style={{ color: 'green' }}>¡Esta es una Ruta Protegida!</h2>
            <p>Solo puedes ver esto si estás logueado.</p>
            <button onClick={handleLogout} style={{ padding: '10px 20px' }}>
                Cerrar Sesión (Logout)
            </button>
        </div>
    );
};

export default CheckoutPage;