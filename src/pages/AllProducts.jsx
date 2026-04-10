import React, { useState, useEffect } from 'react';
import API from '../api/axiosInstance';
import { Link } from 'react-router-dom';

const AllProducts = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const res = await API.get('/items'); 
                setItems(res.data);
            } catch (err) {
                console.error("Error fetching items", err);
            }
        };
        fetchAll();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h2>All Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                {items.map(item => (
                    <div key={item._id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
                        <img 
                            src={item.imageName} 
                            alt={item.itemName || item.name} 
                            style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }} 
                        />
                        {/* Use itemName or name depending on your schema */}
                        <h3>{item.itemName || item.name}</h3>
                        <p>Price: ${item.price}</p>
                        
                        {/* CHANGE: '/product/' to '/items/' to match your App.jsx route */}
                        <Link 
                            to={`/items/${item._id}`} 
                            style={{ 
                                display: 'inline-block', 
                                marginTop: '10px', 
                                padding: '8px 12px', 
                                backgroundColor: '#007bff', 
                                color: 'white', 
                                textDecoration: 'none', 
                                borderRadius: '4px' 
                            }}
                        >
                            View Details
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AllProducts;