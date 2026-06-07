import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Book, Tags, Star, ShoppingBag, DollarSign, TrendingUp, Users } from 'lucide-react';

const AdminDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/dashboard-stats', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setData(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Dashboard Fetch Error:", err);
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return (
        <div className="p-8 flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-blue-600 font-bold">Loading Store Data...</span>
        </div>
    );

    if (!data) return <div className="p-8 text-red-500">Error loading dashboard data.</div>;

    const { stats, recentBooks } = data;

    const statCards = [
        { name: 'Total Books', value: stats.totalBooks, icon: <Book />, color: 'bg-blue-500' },
        { name: 'Categories', value: stats.totalCategories, icon: <Tags />, color: 'bg-emerald-500' },
        { name: 'Bestsellers', value: stats.bestsellers, icon: <Star />, color: 'bg-amber-500' },
        { name: 'Total Orders', value: stats.totalOrders, icon: <ShoppingBag />, color: 'bg-indigo-500' },
        { name: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: <DollarSign />, color: 'bg-rose-500' },
    ];

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-black text-slate-800 mb-8">Dashboard Overview</h1>

            {/* --- Stats Grid --- */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
                {statCards.map((item, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition cursor-default">
                        <div className={`${item.color} p-3 rounded-xl text-white shadow-lg`}>
                            {item.icon}
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">{item.name}</p>
                            <h3 className="text-2xl font-black text-slate-800">{item.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* --- Recent Books Table --- */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h2 className="font-bold text-lg text-slate-800">Recently Added Books</h2>
                        <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-400 text-xs uppercase tracking-wider">
                                <tr>
                                    <th className="p-4">Book</th>
                                    <th className="p-4">Price</th>
                                    <th className="p-4">Category</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {recentBooks.map(book => (
                                    <tr key={book._id} className="hover:bg-slate-50 transition">
                                        <td className="p-4 flex items-center gap-3">
                                            <img 
                                                src={book.image ? `https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/uploads/${book.image}` : 'https://via.placeholder.com/40x50'} 
                                                className="w-10 h-12 object-cover rounded shadow-sm border" 
                                                alt={book.title} 
                                            />
                                            <span className="font-bold text-slate-700">{book.title}</span>
                                        </td>
                                        <td className="p-4 font-bold text-slate-900">₹{book.price}</td>
                                        <td className="p-4">
                                            <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter">
                                                {book.category?.name || 'No Category'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* --- Performance Card --- */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white flex flex-col justify-between shadow-2xl">
                    <div>
                        <div className="bg-white/10 w-fit p-3 rounded-2xl mb-6">
                            <TrendingUp className="text-emerald-400" size={32} />
                        </div>
                        <h2 className="text-3xl font-black mb-2">Performance</h2>
                        <p className="text-slate-400 text-sm">Your bookstore "BookVerse" is growing. You have received {stats.totalOrders} orders so far!</p>
                    </div>
                    
                    <div className="mt-8 space-y-4">
                        <div className="flex justify-between items-end border-b border-white/10 pb-4">
                            <span className="text-slate-400 text-sm uppercase tracking-widest font-bold">Sales Target</span>
                            <span className="text-2xl font-bold text-emerald-400">₹{stats.totalRevenue > 10000 ? '100%' : '65%'}</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                            <div className="bg-emerald-400 h-full" style={{ width: '65%' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;