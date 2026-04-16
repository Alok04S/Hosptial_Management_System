import React, { useEffect, useState } from 'react';
import axios from 'axios';

const OrderList = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchOrders = async () => {
            const userId = localStorage.getItem('userId');
            if (!userId) return;
            try {
                const res = await axios.get(`http://localhost:5001/api/orders/user/${userId}`);
                setOrders(res.data);
            } catch (err) {
                console.error("Error fetching orders:", err);
            }
        };
        fetchOrders();
    }, []);

    return (
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4">My Orders</h3>
            {orders.length === 0 ? (
                <p className="text-slate-500">No orders found.</p>
            ) : (
                <ul className="space-y-3">
                    {orders.map((order) => (
                        <li key={order._id} className="p-3 bg-slate-50 rounded-xl flex justify-between items-center">
                            <div>
                                <p className="font-bold text-sm text-slate-700">Order #{order._id.slice(-6)}</p>
                                <p className="text-xs text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                            </div>
                            <span className="text-blue-600 font-bold text-sm">₹{order.amount}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default OrderList;