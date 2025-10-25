// src/components/Navbar.jsx

import React from 'react';
// 1. Importamos 'Link' para la navegación
import { Link } from 'react-router-dom';
// 2. Importamos 'useCart' para mostrar la cantidad de items
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { cart } = useCart();

    
    const navStyles = {
        background: '#333',
        color: 'white',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    };

    const linkStyles = {
        color: 'white',
        textDecoration: 'none',
        margin: '0 10px',
        fontSize: '18px',
    };

    return (
        <nav style={navStyles}>
            <div>
                {/* Link al Home */}
                <Link to="/" style={linkStyles}>
                    Mi Tienda
                </Link>
            </div>
            <div>
                {/* Link a la lista de productos */}
                <Link to="/products" style={linkStyles}>
                    Productos
                </Link>
                {/* Link al carrito. Mostramos la cantidad de items */}
                <Link to="/cart" style={linkStyles}>
                    Carrito ({cart.length})
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;