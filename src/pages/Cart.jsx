import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CreditCard } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom'; // useNavigate import kiya

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
    const navigate = useNavigate(); 
    const handleCheckout = () => {
        const token = localStorage.getItem('token'); 
        
        if (!token) {
            alert("Please login to proceed to checkout!");
            navigate('/login');
        } else {
            navigate('/checkout');
        }
    };

    return (
        <div className="min-h-screen bg-white text-slate-800">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
                    <div>
                        <h1 className="text-5xl font-black text-slate-900 tracking-tighter">
                            Shopping <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Bag</span>
                        </h1>
                        <p className="text-slate-400 mt-2 font-medium">
                            {cart.length > 0 ? `You have ${cart.length} items in your cart` : 'Your bag is currently empty'}
                        </p>
                    </div>
                    <Link to="/shop" className="flex items-center gap-2 text-purple-600 font-bold hover:underline group">
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Shop
                    </Link>
                </div>

                {cart.length === 0 ? (
                    <div className="text-center py-24 bg-purple-50/50 rounded-[3rem] border-2 border-dashed border-purple-100">
                        <div className="bg-white w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-purple-100">
                            <ShoppingBag size={40} className="text-purple-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">Your cart is empty</h2>
                        <p className="text-slate-400 mb-8">Looks like you haven't added anything to your cart yet.</p>
                        <Link to="/shop" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-purple-200 hover:scale-105 transition-all inline-block">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-6">
                            {cart.map((item) => (
                                <div key={item._id} className="group flex flex-col sm:flex-row items-center gap-6 p-6 bg-white border border-purple-50 rounded-[2.5rem] hover:shadow-xl hover:shadow-purple-50 transition-all duration-500">
                                    <div className="w-24 h-32 bg-slate-50 rounded-2xl overflow-hidden flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                                        <img 
                                            src={`https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/uploads/${item.image}`} 
                                            className="w-full h-full object-cover" 
                                            alt={item.title} 
                                        />
                                    </div>
                                    <div className="flex-1 text-center sm:text-left">
                                        <h3 className="font-bold text-xl text-slate-800 line-clamp-1">{item.title}</h3>
                                        <p className="text-slate-400 text-sm font-medium">by {item.author}</p>
                                        <p className="text-purple-600 font-black mt-3 text-2xl">₹{item.price}</p>
                                    </div>

                                    <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                                        <button 
                                            onClick={() => updateQuantity(item._id, 'dec')} 
                                            className="p-2 hover:bg-white hover:text-purple-600 rounded-xl transition shadow-sm bg-white/50"
                                        >
                                            <Minus size={16}/>
                                        </button>
                                        <span className="font-black w-6 text-center text-slate-700">{item.quantity}</span>
                                        <button 
                                            onClick={() => updateQuantity(item._id, 'inc')} 
                                            className="p-2 hover:bg-white hover:text-purple-600 rounded-xl transition shadow-sm bg-white/50"
                                        >
                                            <Plus size={16}/>
                                        </button>
                                    </div>

                                    <button 
                                        onClick={() => removeFromCart(item._id)} 
                                        className="bg-rose-50 text-rose-400 hover:bg-rose-500 hover:text-white transition-all p-4 rounded-2xl"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-slate-900 rounded-[3rem] p-8 text-white sticky top-28 shadow-2xl shadow-slate-200">
                                <h2 className="text-2xl font-black mb-8 border-b border-white/10 pb-4">Summary</h2>
                                
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-slate-400">
                                        <span>Subtotal</span>
                                        <span className="font-bold text-white">₹{totalPrice}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400">
                                        <span>Shipping</span>
                                        <span className="text-emerald-400 font-bold">FREE</span>
                                    </div>
                                    <div className="flex justify-between text-slate-400">
                                        <span>Tax (GST)</span>
                                        <span className="font-bold text-white">₹0</span>
                                    </div>
                                    <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                                        <span className="text-xl font-bold">Total Amount</span>
                                        <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                                            ₹{totalPrice}
                                        </span>
                                    </div>
                                </div>

                                <button 
                                    onClick={handleCheckout}
                                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 rounded-[1.8rem] font-black text-lg flex items-center justify-center gap-3 hover:shadow-lg hover:shadow-purple-500/30 transition-all active:scale-95 group"
                                >
                                    <CreditCard size={22} className="group-hover:rotate-12 transition-transform" />
                                    Checkout Now
                                </button>
                                
                                <p className="text-center text-[10px] text-slate-500 mt-6 uppercase tracking-widest font-bold">
                                    Secure SSL Encrypted Payment
                                </p>
                            </div>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;