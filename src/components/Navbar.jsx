import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, BookOpen, Heart, LogOut, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile menu state

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsMenuOpen(false); // Page change hone par menu close ho jaye
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  // Nav links helper function (Repeat na karna pade)
  const NavLinks = ({ mobile = false }) => (
    <>
      <Link to="/" className={`font-bold text-sm transition-colors ${isActive('/') ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'} ${mobile ? 'py-3 border-b border-gray-50 w-full' : ''}`}>Home</Link>
      <Link to="/shop" className={`font-bold text-sm transition-colors ${isActive('/shop') ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'} ${mobile ? 'py-3 border-b border-gray-50 w-full' : ''}`}>Shop</Link>
      <Link to="/about" className={`font-bold text-sm transition-colors ${isActive('/about') ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'} ${mobile ? 'py-3 border-b border-gray-50 w-full' : ''}`}>About</Link>
      <Link to="/my-orders" className={`font-bold text-sm transition-colors ${isActive('/my-orders') ? 'text-purple-600' : 'text-gray-500 hover:text-purple-600'} ${mobile ? 'py-3 border-b border-gray-50 w-full' : ''}`}>My Orders</Link>
    </>
  );

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 py-4 border-b border-purple-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* --- LOGO --- */}
        <Link to="/" className="flex items-center gap-2 group z-50">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-xl shadow-lg shadow-purple-200 group-hover:scale-110 transition-transform">
            <BookOpen className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tighter">
            BookVerse
          </span>
        </Link>

        {/* --- DESKTOP CENTER LINKS --- */}
        <div className="hidden md:flex items-center gap-10">
          <NavLinks />
        </div>

        {/* --- RIGHT SIDE ACTIONS --- */}
        <div className="flex items-center gap-2 md:gap-5">
          
          {/* WISHLIST */}
          <Link to="/wishlist" className="relative p-2 text-gray-600 hover:text-rose-500 transition">
            <Heart size={22} className={wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""} />
            {wishlist.length > 0 && (
              <span className="absolute top-0 right-0 bg-rose-500 text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* CART */}
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-purple-600 transition">
            <ShoppingCart size={22} />
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] font-black rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">
                {cart.length}
              </span>
            )}
          </Link>

          {/* AUTH LOGIC */}
          <div className="hidden md:flex items-center">
            {user ? (
              <div className="flex items-center gap-4 border-l pl-5 border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-100 to-pink-100 flex items-center justify-center text-purple-700 font-black border-2 border-white shadow-sm uppercase">
                    {user.name.charAt(0)}
                  </div>
                  <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    <LogOut size={20} />
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-2 rounded-2xl font-bold hover:shadow-lg transition-all text-sm">
                <User size={18} /> Sign In
              </Link>
            )}
          </div>

          {/* --- MOBILE MENU BUTTON --- */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </div>

      {/* --- MOBILE DROPDOWN MENU --- */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-purple-50 shadow-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          <NavLinks mobile={true} />
          
          {user ? (
            <div className="pt-4 flex items-center justify-between border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-black">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{user.name}</p>
                  <p className="text-xs text-gray-400">Account</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-500 font-bold text-sm bg-red-50 px-4 py-2 rounded-xl"
              >
                Logout <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="mt-2 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-bold"
            >
              <User size={18} /> Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;