import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MedicalDashboard = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            const res = await axios.get('http://localhost:5001/api/orders/all');
            setOrders(res.data);
        };
        fetchOrders();
    }, []);

    return (
        <div style={{ padding: '40px' }}>
            <h2>🏪 Medical Store Order Queue</h2>
            <div style={{ marginTop: '20px' }}>
                {orders.map(order => (
                    <div key={order._id} style={{ 
                        background: 'white', 
                        padding: '20px', 
                        borderRadius: '12px', 
                        marginBottom: '10px',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                    }}>
                        <p><strong>Patient:</strong> {order.patient?.name || 'Unknown'}</p>
                        <p><strong>Medicines:</strong> {order.medicines.substring(0, 100)}...</p>
                        <p><strong>Status:</strong> 
                            <span style={{ color: '#2563eb', marginLeft: '10px' }}>{order.status}</span>
                        </p>
                        <button style={{ background: '#2563eb', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px' }}>
                            Mark as Delivered
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MedicalDashboard;