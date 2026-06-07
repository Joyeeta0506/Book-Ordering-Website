import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import BookCard from '../components/BookCard';
import { Heart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const { wishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-slate-50/50 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
              <Heart className="text-rose-500 fill-rose-500" size={36} /> 
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Wishlist</span>
            </h1>
            <p className="text-slate-400 mt-2 font-medium">Your favorite books saved for later</p>
          </div>
          <Link to="/shop" className="text-purple-600 font-bold flex items-center gap-2 hover:underline">
            <ArrowLeft size={18} /> Back to Shop
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-purple-100">
             <div className="w-24 h-24 bg-rose-50 text-rose-300 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={48} />
             </div>
             <h2 className="text-2xl font-bold text-slate-800">Your wishlist is empty</h2>
             <p className="text-slate-400 mt-2">Start liking books to see them here!</p>
             <Link to="/shop" className="mt-8 inline-block bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold">
               Explore Books
             </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {wishlist.map(book => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;