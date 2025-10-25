// src/pages/LoginPage.jsx

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        // 1. Llama a la función login del contexto
        login();
        // 2. Redirige al usuario al checkout (o donde quieras)
        navigate('/checkout');
    };

    return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
            <h1>Iniciar Sesión</h1>
            <p>Esta es una página de login simulada.</p>
            <button onClick={handleLogin} style={{ padding: '10px 20px', fontSize: '1.1em' }}>
                Ingresar (Simulado)
            </button>
        </div>
    );
};

export default LoginPage;