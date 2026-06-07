import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Star, ShoppingCart, Heart, ArrowLeft, ShieldCheck, Truck, BookOpen } from 'lucide-react';
import { useCart } from './context/CartContext';
import { useWishlist } from './context/WishlistContext';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/books/${id}`);
        setBook(res.data.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!book) return <div className="min-h-screen flex items-center justify-center">Book Not Found</div>;

  const liked = isInWishlist(book._id);

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-7xl mx-auto px-6 pt-32">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 font-bold hover:text-purple-600 transition mb-10 group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Collection
        </button>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="relative bg-purple-50/50 rounded-[3rem] p-12 flex items-center justify-center overflow-hidden border border-purple-50">
            {book.isBestseller && (
                <div className="absolute top-8 left-8 bg-white px-4 py-2 rounded-full text-xs font-black text-purple-600 shadow-xl z-20 flex items-center gap-2 uppercase tracking-widest">
                    <Star size={14} fill="currentColor" /> Bestseller
                </div>
            )}
            <img 
              src={`https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/uploads/${book.image}`} 
              alt={book.title} 
              className="w-full max-h-[500px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="space-y-8">
            <div>
              <span className="text-purple-400 font-black text-xs uppercase tracking-[0.3em]">{book.category?.name}</span>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 mt-2 leading-tight">{book.title}</h1>
              <p className="text-xl text-slate-400 mt-2 font-medium italic">by {book.author}</p>
            </div>

            <div className="flex items-center gap-4">
               <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
               </div>
               <span className="text-slate-400 font-bold text-sm">(4.8 / 5.0 Customer Reviews)</span>
            </div>

            <div className="flex items-baseline gap-4">
               <span className="text-5xl font-black text-slate-900">₹{book.price}</span>
               <span className="text-2xl text-slate-300 line-through font-bold">₹{Math.round(book.price * 1.2)}</span>
               <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-lg text-xs font-black uppercase">20% OFF</span>
            </div>

            <p className="text-slate-500 leading-loose text-lg text-justify font-medium">
              {book.description || "No description available for this book. This is a high-quality academic resource perfect for students and professionals looking to expand their knowledge in this field."}
            </p>

            <div className="grid grid-cols-2 gap-4 py-6 border-y border-purple-50">
               <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-50 rounded-2xl text-purple-600"><Truck size={20}/></div>
                  <span className="text-sm font-bold text-slate-600">Free Academic Delivery</span>
               </div>
               <div className="flex items-center gap-3">
                  <div className="p-3 bg-pink-50 rounded-2xl text-pink-600"><ShieldCheck size={20}/></div>
                  <span className="text-sm font-bold text-slate-600">Authentic Publication</span>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => addToCart(book)}
                disabled={book.stock <= 0}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 rounded-[1.8rem] font-black text-lg flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-purple-200 transition-all active:scale-95 disabled:opacity-50"
              >
                <ShoppingCart size={22} /> {book.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
              
              <button 
                onClick={() => toggleWishlist(book)}
                className={`p-5 rounded-[1.8rem] border-2 transition-all ${liked ? 'bg-rose-50 border-rose-500 text-rose-500' : 'border-slate-100 text-slate-400 hover:border-rose-500 hover:text-rose-500'}`}
              >
                <Heart size={26} fill={liked ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest pt-4">
               <BookOpen size={16} /> Currently {book.stock} units in academic stock
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;