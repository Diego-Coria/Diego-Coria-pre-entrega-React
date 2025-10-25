// src/context/CartContext.jsx

import { createContext, useState, useContext } from 'react';

// 1. Crear el Contexto
// Esto es lo que los componentes van a consumir
export const CartContext = createContext();

// Hook personalizado para usar el contexto más fácil
export const useCart = () => {
    return useContext(CartContext);
}

// 2. Crear el Proveedor (Provider)
// Este es el que envuelve la app y "provee" el estado
export const CartProvider = ({ children }) => {
    // Aquí vive el estado del carrito
    const [cart, setCart] = useState([]);

    // Función para agregar un item al carrito
    const addItem = (product) => {
        // Lógica simple: solo agrega el producto
        // (Más adelante podemos mejorarla para que no agregue duplicados)
        setCart(prevCart => [...prevCart, product]);
        console.log('Producto agregado:', product);
    };

    // Función para limpiar el carrito (la necesitarás)
    const clearCart = () => {
        setCart([]);
    };

    // (Aquí podrías agregar removeItem, etc.)

    return (
        <CartContext.Provider value={{ cart, addItem, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};