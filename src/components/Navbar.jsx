import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, BookOpen, Search, Heart, LogOut, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();
  
  // LocalStorage se user check karne ke liye state
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Login ke waqt jo user data save kiya tha use fetch karein
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, [location]); // Location change hone par re-check karega (Login ke baad redirect pe)

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 py-4 border-b border-purple-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* --- LOGO --- */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-xl shadow-lg shadow-purple-200 group-hover:scale-110 transition-transform">
            <BookOpen className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tighter">
            BookVerse
          </span>
        </Link>

        {/* --- CENTER LINKS --- */}
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className={`font-bold text-sm transition-colors ${isActive('/') ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'}`}>Home</Link>
          <Link to="/shop" className={`font-bold text-sm transition-colors ${isActive('/shop') ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'}`}>Shop</Link>
          <Link to="/about" className={`font-bold text-sm transition-colors ${isActive('/about') ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'}`}>About</Link>
          <Link to="/my-orders" className={`font-bold text-sm transition-colors ${isActive('/my-orders') ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'}`}>My Orders</Link>
        </div>

        {/* --- RIGHT SIDE ACTIONS --- */}
        <div className="flex items-center gap-5">
          

          {/* --- WISHLIST ICON --- */}
          <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-rose-500 transition group">
            <Heart size={24} className={wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""} />
            {wishlist.length > 0 && (
              <span className="absolute top-0 right-0 bg-rose-500 text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow-lg">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* --- CART ICON --- */}
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-purple-600 transition group">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] font-black rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow-lg">
                {cart.length}
              </span>
            )}
          </Link>

          {/* --- AUTH LOGIC (LOGIN VS PROFILE) --- */}
          {user ? (
            <div className="flex items-center gap-4 border-l pl-5 border-gray-100">
              {/* User Profile Circle */}
              <div className="flex items-center gap-3 group cursor-pointer relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-100 to-pink-100 flex items-center justify-center text-purple-700 font-black border-2 border-white shadow-sm group-hover:shadow-md transition-all uppercase">
                  {user.name.charAt(0)}
                </div>
                <div className="hidden lg:block">
                  <p className="text-[10px] font-black text-gray-400 uppercase leading-none">Account</p>
                  <p className="text-sm font-bold text-gray-800">{user.name.split(' ')[0]}</p>
                </div>

                {/* Logout Tooltip/Button */}
                <button 
                  onClick={handleLogout}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </div>
          ) : (
            /* Sign In Button if not logged in */
            <Link 
              to="/login" 
              className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2.5 rounded-2xl font-bold hover:shadow-xl hover:shadow-purple-200 transition-all active:scale-95 text-sm"
            >
              <User size={18} />
              Sign In
            </Link>
          )}

          {/* Admin shortcut (Only if dev or admin role exists) */}
          {/* <Link to="/admin/books" className="hidden lg:block text-[10px] text-gray-300 hover:text-purple-600 transition border border-gray-100 px-2 py-1 rounded">
             Admin
          </Link> */}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;