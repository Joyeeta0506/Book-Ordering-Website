import React from 'react';
import { Link } from 'react-router-dom'; 
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Star, Eye, ShoppingCart, Heart } from 'lucide-react'; 

const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const imageUrl = `http://localhost:5000/uploads/${book.image}`;
  const liked = isInWishlist(book._id);

  return (
    <div className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-purple-100 transition-all duration-500 hover:-translate-y-2 border border-purple-50 flex flex-col h-full">
      
      <div className="relative overflow-hidden bg-purple-50/50 h-72 flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100/40 to-pink-100/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <img 
          src={imageUrl} 
          alt={book.title} 
          className="relative z-10 object-contain h-full w-full drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300x400?text=No+Cover'; }}
        />

        <button 
          onClick={() => toggleWishlist(book)}
          className={`absolute top-4 right-4 z-30 p-3 rounded-full shadow-lg transition-all duration-300 transform ${
            liked 
            ? 'bg-rose-500 text-white scale-110' 
            : 'bg-white/90 backdrop-blur-md text-gray-400 hover:text-rose-500 hover:scale-110'
          }`}
        >
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
        </button>

        {book.isBestseller && (
          <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black text-purple-600 shadow-sm border border-purple-50 flex items-center gap-1 uppercase tracking-wider">
            <Star size={10} className="fill-purple-600" /> Bestseller
          </div>
        )}

        {/* --- VIEW DETAILS LINK (EYE ICON) --- */}
        <Link 
          to={`/book/${book._id}`}
          className="absolute bottom-4 right-4 z-20 bg-white/90 backdrop-blur-md text-purple-600 rounded-full p-3 shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white flex items-center justify-center"
        >
          <Eye size={18} />
        </Link>
      </div>
      
      {/* --- CONTENT SECTION --- */}
      <div className="p-6 flex flex-col flex-1">
        <span className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em] mb-2">
          {book.category?.name || "Collection"}
        </span>

        <h3 className="font-bold text-lg text-gray-800 line-clamp-1 group-hover:text-purple-600 transition-colors duration-300">
          {book.title}
        </h3>
        <p className="text-gray-400 text-sm mt-1 font-medium italic">by {book.author}</p>
        
        <div className="flex items-center gap-1 mt-3">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => ( <Star key={i} size={12} fill="currentColor" /> ))}
          </div>
          <span className="text-gray-300 text-xs font-bold ml-1">(4.8)</span>
        </div>
        
        <div className="mt-auto pt-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-gray-900">₹{book.price}</span>
            <span className="text-gray-300 text-xs line-through font-bold">₹{Math.round(book.price * 1.2)}</span>
          </div>

          {book.stock > 0 ? (
            <button 
              onClick={() => addToCart(book)}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-2xl shadow-lg shadow-purple-100 hover:shadow-purple-200 transition-all active:scale-95 group/btn"
            >
              <ShoppingCart size={20} className="group-hover/btn:rotate-12 transition-transform" />
            </button>
          ) : (
            <button disabled className="bg-gray-100 text-gray-400 px-4 py-2 rounded-2xl text-[10px] font-black cursor-not-allowed uppercase">
              Sold Out
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;