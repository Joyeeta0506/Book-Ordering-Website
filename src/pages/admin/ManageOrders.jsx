import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Truck, CheckCircle, Clock, Eye } from 'lucide-react';

const ManageOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const getAuthHeader = () => ({
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/orders/admin/all', getAuthHeader());
            setOrders(res.data.orders);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching orders", err);
            setLoading(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            await axios.put(`https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/orders/admin/${orderId}`, 
                { status: newStatus }, 
                getAuthHeader()
            );
            alert("Status Updated!");
            fetchOrders(); 
        } catch (err) {
            alert("Failed to update status");
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700';
            case 'Shipped': return 'bg-blue-100 text-blue-700';
            case 'Processing': return 'bg-yellow-100 text-yellow-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Customer Orders</h1>
                <p className="text-gray-500">Track and manage all book purchases</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="p-4 text-xs font-bold uppercase text-gray-500">Order ID</th>
                            <th className="p-4 text-xs font-bold uppercase text-gray-500">Customer</th>
                            <th className="p-4 text-xs font-bold uppercase text-gray-500">Total Price</th>
                            <th className="p-4 text-xs font-bold uppercase text-gray-500">Status</th>
                            <th className="p-4 text-xs font-bold uppercase text-gray-500">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr><td colSpan="5" className="p-10 text-center">Loading Orders...</td></tr>
                        ) : orders.map(order => (
                            <tr key={order._id} className="hover:bg-gray-50 transition">
                                <td className="p-4 font-mono text-sm text-blue-600">
                                    #{order._id.slice(-8).toUpperCase()}
                                </td>
                                <td className="p-4">
                                    <div className="text-sm font-bold text-gray-800">{order.user?.name}</div>
                                    <div className="text-xs text-gray-500">{order.user?.email}</div>
                                </td>
                                <td className="p-4 font-bold text-gray-700">
                                    ₹{order.totalPrice}
                                </td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.orderStatus)}`}>
                                        {order.orderStatus || 'Processing'}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <select 
                                        className="text-xs border border-gray-300 rounded p-1 outline-none focus:border-blue-500"
                                        value={order.orderStatus || 'Processing'}
                                        onChange={(e) => updateStatus(order._id, e.target.value)}
                                    >
                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageOrders;