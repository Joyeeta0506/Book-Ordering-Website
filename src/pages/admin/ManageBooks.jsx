import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit, Plus, Star } from 'lucide-react';

const ManageBooks = () => {
    const [books, setBooks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [imageFile, setImageFile] = useState(null);
    const [formData, setFormData] = useState({
        title: '', 
        author: '', 
        price: '', 
        category: '', 
        stock: '', 
        description: '',
        isBestseller: false // Bestseller state
    });

    useEffect(() => {
        fetchBooks();
        fetchCategories();
    }, []);

    const fetchBooks = async () => {
        try {
            const res = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/books');
            setBooks(res.data.data);
        } catch (err) {
            console.error("Error fetching books", err);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/categories');
            setCategories(res.data);
        } catch (err) {
            console.error("Error fetching categories", err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!imageFile) return alert("Please upload a book cover image");
        const data = new FormData();
        data.append('title', formData.title);
        data.append('author', formData.author);
        data.append('price', formData.price);
        data.append('category', formData.category);
        data.append('stock', formData.stock);
        data.append('description', formData.description);
        data.append('isBestseller', formData.isBestseller);
        data.append('image', imageFile); 

        try {
            const response = await axios.post('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/books', data, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (response.data.success) {
                alert("Book Added Successfully! 🎉");
                fetchBooks(); 
                setFormData({ title: '', author: '', price: '', category: '', stock: '', description: '', isBestseller: false });
                setImageFile(null);
                e.target.reset(); 
            }
        } catch (err) {
            console.error(err);
            alert("Error: " + (err.response?.data?.message || "Something went wrong"));
        }
    };

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Manage Books</h1>
                <p className="text-sm text-gray-500">Total Books: {books.length}</p>
            </div>

            {/* --- ADD BOOK FORM --- */}
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg mb-10 border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-5">
                
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-600 ml-1">Book Title</label>
                    <input type="text" placeholder="e.g. The Alchemist" className="border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-600 ml-1">Author Name</label>
                    <input type="text" placeholder="e.g. Paulo Coelho" className="border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition" value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} required />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-600 ml-1">Price (₹)</label>
                    <input type="number" placeholder="599" className="border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-600 ml-1">Category</label>
                    <select className="border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} required>
                        <option value="">Select Category</option>
                        {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
                    </select>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-600 ml-1">Stock Quantity</label>
                    <input type="number" placeholder="50" className="border p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} required />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-600 ml-1">Cover Image</label>
                    <input type="file" accept="image/*" className="border p-1.5 rounded-xl cursor-pointer file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" onChange={(e) => setImageFile(e.target.files[0])} required />
                </div>

                {/* Bestseller Checkbox */}
                <div className="flex items-center gap-3 border p-2.5 rounded-xl bg-blue-50/50 border-blue-100 md:col-span-1">
                    <input 
                        type="checkbox" 
                        id="bestseller"
                        className="w-5 h-5 accent-blue-600 cursor-pointer"
                        checked={formData.isBestseller} 
                        onChange={(e) => setFormData({...formData, isBestseller: e.target.checked})} 
                    />
                    <label htmlFor="bestseller" className="text-sm font-bold text-blue-800 cursor-pointer flex items-center gap-1">
                        <Star size={16} className="fill-blue-600"/> Mark as Bestseller
                    </label>
                </div>

                <div className="md:col-span-3 flex flex-col gap-1">
                    <label className="text-sm font-semibold text-gray-600 ml-1">Book Description</label>
                    <textarea placeholder="Write a short summary of the book..." className="border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition h-24" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <button className="bg-blue-600 text-white p-4 rounded-xl font-bold md:col-span-3 hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center justify-center gap-2 text-lg">
                    <Plus size={22}/> Add New Book
                </button>
            </form>

            {/* --- BOOKS TABLE --- */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="p-5 text-sm font-bold text-gray-600">Book Details</th>
                            <th className="p-5 text-sm font-bold text-gray-600">Category</th>
                            <th className="p-5 text-sm font-bold text-gray-600">Status</th>
                            <th className="p-5 text-sm font-bold text-gray-600">Pricing</th>
                            <th className="p-5 text-sm font-bold text-gray-600 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {books.length > 0 ? books.map(book => (
                            <tr key={book._id} className="hover:bg-blue-50/30 transition">
                                <td className="p-5 flex items-center gap-4">
                                    <div className="w-12 h-16 bg-gray-100 rounded-lg overflow-hidden shadow-sm flex-shrink-0">
                                        <img src={`https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/uploads/${book.image}`} className="w-full h-full object-cover" alt="" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">{book.title}</p>
                                        <p className="text-xs text-gray-500">by {book.author}</p>
                                    </div>
                                </td>
                                <td className="p-5 italic text-gray-600">
                                    <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-medium">
                                        {book.category?.name || 'No Category'}
                                    </span>
                                </td>
                                <td className="p-5">
                                    <div className="flex flex-col gap-1">
                                        {book.isBestseller && (
                                            <span className="w-fit bg-orange-100 text-orange-700 px-2 py-0.5 rounded-md text-[10px] font-black border border-orange-200 uppercase tracking-tighter">
                                                ⭐ Bestseller
                                            </span>
                                        )}
                                        <span className={`text-xs font-semibold ${book.stock > 10 ? 'text-green-600' : 'text-red-500'}`}>
                                            Stock: {book.stock}
                                        </span>
                                    </div>
                                </td>
                                <td className="p-5">
                                    <p className="font-extrabold text-gray-900 text-lg">₹{book.price}</p>
                                </td>
                                <td className="p-5">
                                    <div className="flex justify-center gap-4 text-gray-400">
                                        <button className="hover:text-blue-600 transition p-2 hover:bg-white rounded-full shadow-sm">
                                            <Edit size={18}/>
                                        </button>
                                        <button className="hover:text-red-600 transition p-2 hover:bg-white rounded-full shadow-sm">
                                            <Trash2 size={18}/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5" className="p-10 text-center text-gray-400 italic">No books available in the store.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageBooks;