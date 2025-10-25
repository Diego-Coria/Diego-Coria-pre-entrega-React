// src/components/ProtectedRoute.jsx

import React from 'react';
import { useAuth } from '../context/AuthContext';
// 1. Importa 'Navigate' para redirigir
import { Navigate } from 'react-router-dom';

// 2. Recibe 'children', que es la página que queremos proteger
const ProtectedRoute = ({ children }) => {
    const { isLoggedIn } = useAuth();

    // 3. Lógica de protección
    if (!isLoggedIn) {
        // 4. Si no está logueado, lo REDIRIGE al login
        // 'replace' evita que pueda volver atrás con la flecha del navegador
        return <Navigate to="/login" replace />;
    }

    // 5. Si SÍ está logueado, muestra la página protegida
    return children;
};

export default ProtectedRoute;