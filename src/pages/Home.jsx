import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import BookCard from '../components/BookCard';
// Yahan maine Facebook/Instagram ko Share aur Message icons se replace kiya hai jo purane versions mein bhi hote hain
import { 
  Search, Sparkles, BookText, Briefcase, Cpu, Heart, Brain, Palette, 
  Star, Share2, MessageCircle, Send, Mail, MapPin, Phone 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const booksRes = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/books');
        const catsRes = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/categories');
        setBooks(booksRes.data.data);
        setCategories(catsRes.data);
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  const filteredBooks = selectedCategory === "All" 
    ? books 
    : books.filter(book => book.category?.name === selectedCategory);

  const testimonials = [
    {
      id: 1,
      name: "Aarav Sharma",
      role: "Avid Reader",
      content: "The collection here is mind-blowing. I found some rare editions that I couldn't find anywhere else!",
      rating: 5,
      img: "https://i.pravatar.cc/150?u=1"
    },
    {
      id: 2,
      name: "Sneha Kapoor",
      role: "Literature Student",
      content: "Delivery was super fast and the books came in perfect condition. My go-to bookstore now!",
      rating: 5,
      img: "https://i.pravatar.cc/150?u=2"
    },
    {
      id: 3,
      name: "Ishaan Verma",
      role: "Tech Lead",
      content: "Great UI and easy to find tech books. The recommendation engine is actually very accurate.",
      rating: 4,
      img: "https://i.pravatar.cc/150?u=3"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full text-xs font-bold border border-purple-100">
            <Sparkles size={14} />
            Best pick of the month · 50k+ readers
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1]">
            Open a book, <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              open a new world
            </span> 🍃
          </h1>
          
          <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
            Explore thousands of stories, bestsellers, and hidden gems. Your next adventure is one click away.
          </p>

         <div className="flex gap-4">
  <Link to="/shop">
    <button className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-black text-lg shadow-xl shadow-purple-200 hover:shadow-2xl hover:scale-105 transition-all">
      <Search size={22} />
      Explore Shop
    </button>
  </Link>
  
  <button className="px-8 py-4 rounded-2xl font-bold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-all">
    View Deals
  </button>
</div>
        </div>

        <div className="flex-1 relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-[3rem] -rotate-3 z-0 opacity-50"></div>
          <img 
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1000" 
            alt="Hero Books" 
            className="relative z-10 rounded-[2.5rem] shadow-2xl object-cover w-full h-[450px]"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-purple-50">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {[
                { name: 'Literary', icon: <BookText className="text-purple-500" /> },
                { name: 'Business', icon: <Briefcase className="text-pink-500" /> },
                { name: 'Tech & AI', icon: <Cpu className="text-indigo-500" /> },
                { name: 'Romance', icon: <Heart className="text-rose-500" /> },
                { name: 'Self growth', icon: <Brain className="text-purple-600" /> },
                { name: 'Art & Design', icon: <Palette className="text-pink-600" /> },
            ].map((cat) => (
                <button 
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`flex flex-col items-center gap-4 p-8 rounded-[2rem] transition-all border ${
                    selectedCategory === cat.name 
                    ? 'bg-white shadow-2xl border-purple-200 scale-105' 
                    : 'bg-purple-50/30 border-transparent hover:bg-white hover:shadow-xl hover:border-purple-100'
                  }`}
                >
                    <div className="bg-white p-4 rounded-2xl shadow-sm">{cat.icon}</div>
                    <span className="font-bold text-gray-700 text-sm">{cat.name}</span>
                </button>
            ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {filteredBooks.map(book => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      </section>

      <section className="bg-purple-50/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">What our readers say</h2>
            <p className="text-gray-500">Join over 50,000+ happy book lovers worldwide</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-shadow border border-purple-100">
                <div className="flex gap-1 mb-4 text-orange-400">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic mb-6 leading-relaxed">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-2xl object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-xs text-purple-600 font-semibold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    <Footer/>
    </div>
  );
};

export default Home;