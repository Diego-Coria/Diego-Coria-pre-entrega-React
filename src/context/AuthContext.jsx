// src/context/AuthContext.jsx

import React, { createContext, useState, useContext } from 'react';

// 1. Crear el Contexto y el Hook
export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

// 2. Crear el Proveedor
export const AuthProvider = ({ children }) => {
    // 3. El estado clave: ¿está logueado?
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    // 4. Función para simular un login
    const login = () => {
        setIsLoggedIn(true);
        console.log('Usuario logueado');
    };

    // 5. Función para simular un logout
    const logout = () => {
        setIsLoggedIn(false);
        console.log('Usuario deslogueado');
    };

    // 6. Pasamos el estado y las funciones al value
    return (
        <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};