import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageCategories = () => {
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState('');

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/categories');
            setCategories(res.data);
        } catch (err) {
            console.error("Error fetching categories");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/categories', { name });
            alert("Category Added!");
            setName('');
            fetchCategories();
        } catch (err) {
            alert("Error adding category");
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8">Manage Categories</h1>
            <form onSubmit={handleSubmit} className="flex gap-4 mb-8 bg-white p-6 rounded-xl shadow-sm border">
                <input 
                    type="text" 
                    className="border p-2 rounded w-full max-w-md outline-none focus:ring-2 focus:ring-blue-500" 
                    placeholder="Enter Category Name (e.g. Science Fiction)" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <button className="bg-blue-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-blue-700 transition">
                    Add Category
                </button>
            </form>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden max-w-2xl">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4">#</th>
                            <th className="p-4">Category Name</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map((cat, index) => (
                            <tr key={cat._id} className="border-b hover:bg-gray-50">
                                <td className="p-4 text-gray-500">{index + 1}</td>
                                <td className="p-4 font-medium">{cat.name}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageCategories;