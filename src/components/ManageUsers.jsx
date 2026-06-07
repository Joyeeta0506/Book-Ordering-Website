import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, User, Mail, Calendar, ShieldCheck } from 'lucide-react';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const getAuthHeader = () => {
        const token = localStorage.getItem('token');
        return { 
            headers: { Authorization: `Bearer ${token}` } 
        };
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/auth/users', getAuthHeader());
            setUsers(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching users", err);
            if (err.response?.status === 401 || err.response?.status === 403) {
                alert("Session expired or Access Denied. Please login again.");
            }
            setLoading(false);
        }
    };

    const deleteUser = async (id) => {
        if(window.confirm("Are you sure you want to delete this user?")) {
            try {
                await axios.delete(`https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/auth/users/${id}`, getAuthHeader());
                
                setUsers(users.filter(user => user._id !== id));
                alert("User removed successfully");
            } catch (err) {
                alert(err.response?.data?.message || "Error deleting user");
            }
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Registered Users</h1>
                    <p className="text-sm text-gray-500">Manage and view all your store customers</p>
                </div>
                <div className="bg-blue-50 px-4 py-2 rounded-xl border border-blue-100 text-center min-w-[100px]">
                    <p className="text-blue-700 font-bold text-xl">{users.length}</p>
                    <p className="text-blue-500 text-xs uppercase font-bold">Total Users</p>
                </div>
            </div>
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="p-5 text-sm font-bold text-gray-600">User Info</th>
                            <th className="p-5 text-sm font-bold text-gray-600">Email Address</th>
                            <th className="p-5 text-sm font-bold text-gray-600">Role</th>
                            <th className="p-5 text-sm font-bold text-gray-600">Joined Date</th>
                            <th className="p-5 text-sm font-bold text-gray-600 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {loading ? (
                            <tr><td colSpan="5" className="p-10 text-center text-gray-400">Loading users...</td></tr>
                        ) : users.length > 0 ? users.map(user => (
                            <tr key={user._id} className="hover:bg-blue-50/30 transition">
                                <td className="p-5 flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-sm">
                                        <User size={20}/>
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">{user.name}</p>
                                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">ID: {user._id.slice(-6)}</p>
                                    </div>
                                </td>
                                <td className="p-5">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Mail size={16} className="text-gray-400"/>
                                        <span className="text-sm">{user.email}</span>
                                    </div>
                                </td>
                                <td className="p-5">
                                    {/* Yahan user.role ke basis par badge dikha sakte hain */}
                                    <span className={`flex items-center gap-1 w-fit px-3 py-1 rounded-full text-xs font-bold border ${
                                        user.role === 'admin' 
                                        ? 'bg-purple-100 text-purple-700 border-purple-200' 
                                        : 'bg-green-100 text-green-700 border-green-200'
                                    }`}>
                                        <ShieldCheck size={14}/> {user.role === 'admin' ? 'Admin' : 'Customer'}
                                    </span>
                                </td>
                                <td className="p-5">
                                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                                        <Calendar size={16}/>
                                        {new Date(user.createdAt).toLocaleDateString('en-GB')}
                                    </div>
                                </td>
                                <td className="p-5 text-center">
                                    <button 
                                        onClick={() => deleteUser(user._id)}
                                        className="text-gray-400 hover:text-red-600 transition p-2 hover:bg-red-50 rounded-full"
                                        title="Delete User"
                                    >
                                        <Trash2 size={20}/>
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="p-10 text-center text-gray-400 italic">No users found in the database.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageUsers;