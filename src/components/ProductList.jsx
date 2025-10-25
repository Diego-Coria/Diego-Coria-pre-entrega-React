// src/components/ProductList.jsx


import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext.jsx';

import { Link } from 'react-router-dom'; 

const ProductList = () => {
   
    const { addItem } = useCart();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                if (!response.ok) {
                    throw new Error('La respuesta de la red no fue OK');
                }
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                setError(error.message);
                console.error("Error al traer los productos:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    
    if (loading) {
        return <p>Cargando productos...</p>;
    }

    if (error) {
        return <p>Error al cargar los productos: {error}</p>;
    }

    
   
    return (
        <div>
            <h2>Lista de Productos</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                
                {products.map(product => (
                    
                    // Envuelve CADA producto en un <Link>
                    <Link 
                        key={product.id} 
                        to={`/product/${product.id}`} 
                        style={{ textDecoration: 'none', color: 'black' }}
                    >
                        <div style={{ border: '1px solid #ccc', padding: '15px', textAlign: 'center', height: '100%' }}>
                            
                            <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
                            
                            <h3 style={{ fontSize: '16px', height: '60px' }}>{product.title}</h3>
                            <p>Precio: ${product.price}</p>
                            
                            {/* El botón de "Agregar" */}
                            <button 
                                // Detenemos la propagación del clic
                                onClick={(e) => {
                                    e.preventDefault(); // Evita que el Link se active
                                    addItem(product);   // Solo agrega al carrito
                                }}
                            >
                                Agregar al Carrito
                            </button>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
