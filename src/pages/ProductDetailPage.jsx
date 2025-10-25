// src/pages/ProductDetailPage.jsx

import React, { useState, useEffect } from 'react';
// 1. Importamos 'useParams' para leer el ID de la URL
import { useParams, Link } from 'react-router-dom';
// 2. Importamos 'useCart' para poder agregar al carrito DESDE esta página
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
    // 3. 'useParams' nos da un objeto con los parámetros de la URL
    // Si la ruta es /product/:productId, 'productId' estará disponible
    const { productId } = useParams(); 
    const { addItem } = useCart();

    // 4. Estados para este componente (igual que en ProductList)
    const [product, setProduct] = useState(null); // 'null' al inicio, no un array
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 5. 'useEffect' para buscar ESE producto
    useEffect(() => {
        // La API nos permite pedir un solo producto por su ID
        const fetchProduct = async () => {
            setLoading(true);
            setError(null);
            try {
                // 6. Usamos el 'productId' de la URL para la API
                const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
                if (!response.ok) {
                    throw new Error('Ese producto no existe');
                }
                const data = await response.json();
                setProduct(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [productId]); // 7. IMPORTANTE: El 'useEffect' se repite SI EL 'productId' CAMBIA

    // 8. Renderizado condicional
    if (loading) {
        return <p>Cargando detalle del producto...</p>;
    }
    if (error) {
        return <p>Error: {error}. <Link to="/products">Volver a productos</Link></p>;
    }
    if (!product) { // Si por alguna razón no hay producto
        return <p>Producto no encontrado.</p>
    }

    // 9. Si todo está OK, mostramos el detalle
    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: 'auto' }}>
            <img src={product.image} alt={product.title} style={{ width: '300px', float: 'left', marginRight: '30px' }} />
            <h1>{product.title}</h1>
            <p style={{ fontSize: '1.2em' }}>{product.description}</p>
            <h2 style={{ color: 'green' }}>Precio: ${product.price}</h2>
            <button 
                onClick={() => addItem(product)} 
                style={{ padding: '10px 20px', fontSize: '1.1em' }}
            >
                Agregar al Carrito
            </button>
            <br />
            <br />
            <Link to="/products">Volver al listado</Link>
        </div>
    );
};

export default ProductDetailPage;