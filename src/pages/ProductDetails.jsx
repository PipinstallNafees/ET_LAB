import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axiosInstance';

const ProductDetails = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);

    useEffect(() => {
        const fetchItem = async () => {
            try {
                // Hits http://localhost:5000/items/69b38ba...
                const res = await API.get(`/items/${id}`); 
                
                // Your data arrives as an array, so we take the first object [0]
                if (res.data && Array.isArray(res.data)) {
                    setItem(res.data[0]);
                } else {
                    setItem(res.data);
                }
            } catch (err) {
                console.error("Error fetching details", err);
            }
        };
        fetchItem();
    }, [id]);

    if (!item) return <div style={{ padding: '20px' }}>Loading product details...</div>;

    return (
        <div style={{ maxWidth: '600px', margin: '20px auto', border: '1px solid #ccc', padding: '20px', fontFamily: 'Arial' }}>
            {/* Since imageName is already a full URL, we use it directly */}
            <img 
                src={item.imageName} 
                alt={item.itemName} 
                style={{ width: '100%', borderRadius: '8px', marginBottom: '15px' }} 
            />
            
            <h1 style={{ margin: '0 0 10px 0' }}>{item.itemName}</h1>
            
            <p><strong>Price:</strong> {item.price} BDT</p>
            <p><strong>Status:</strong> <span style={{ color: item.status === 'sold' ? 'red' : 'green' }}>{item.status}</span></p>
            
            {/* Using the exact keys from your JSON */}
            <p><strong>Description:</strong> {item.decsription}</p>
            <p><strong>Category:</strong> {item.catagory}</p>
            <p><strong>Condition:</strong> {item.condition}</p>
            
            <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '5px', border: '1px solid #ddd' }}>
                <h3>Owner Information</h3>
                {item.owner ? (
                    <>
                        <p><strong>Name:</strong> {item.owner.name}</p>
                        <p><strong>Email:</strong> {item.owner.email}</p>
                        <p><strong>Mobile:</strong> {item.owner.mobile}</p>
                        <p><strong>SIC:</strong> {item.owner.sic}</p>
                    </>
                ) : (
                    <p>No owner information available.</p>
                )}
            </div>
        </div>
    );
};

export default ProductDetails;