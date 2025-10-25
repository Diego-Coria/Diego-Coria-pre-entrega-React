// src/components/Cart.jsx

import React from 'react';
// 1. Importa el hook 'useCart'
import { useCart } from '../context/CartContext.jsx';

const Cart = () => {
    // 2. Trae el estado 'cart' y la función 'clearCart'
    const { cart, clearCart } = useCart();

    return (
        <div style={{ border: '2px solid blue', padding: '10px', marginTop: '20px' }}>
            <h2>Carrito de Compras</h2>

            {/* 3. Muestra un mensaje si el carrito está vacío */}
            {cart.length === 0 ? (
                <p>El carrito está vacío</p>
            ) : (
                <ul>
                    {/* 4. Mapea y muestra los productos del carrito */}
                    {cart.map((item, index) => (
                        <li key={index}>
                            {item.title} - ${item.price}
                        </li>
                    ))}
                </ul>
            )}

            {cart.length > 0 && (
                <button onClick={clearCart}>
                    Vaciar Carrito
                </button>
            )}
        </div>
    );
};

export default Cart;