// src/pages/CartPage.jsx
import React from 'react';
import Cart from '../components/Cart'; // Importa el componente que YA tenías

const CartPage = () => {
    return (
        <div style={{ padding: '20px' }}>
            {/* Esta página simplemente renderiza el componente del carrito */}
            <Cart />
        </div>
    );
};

export default CartPage;