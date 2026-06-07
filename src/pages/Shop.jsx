import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import { Search, SlidersHorizontal, ChevronDown, LayoutGrid } from 'lucide-react';

const Shop = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // --- 1. DYNAMIC DATA FETCHING ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Dono APIs ko ek saath call kar rahe hain
        const [booksRes, catsRes] = await Promise.all([
          axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/books'),
          axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/categories')
        ]);

        // Backend response format: booksRes.data.data
        setBooks(booksRes.data.data);
        setFilteredBooks(booksRes.data.data);
        
        // Categories array setup
        setCategories(catsRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching shop data:", err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- 2. DYNAMIC FILTER LOGIC ---
  useEffect(() => {
    let result = books;

    // Category Filter
    if (selectedCategory !== "All") {
      result = result.filter(book => book.category?.name === selectedCategory);
    }

    // Search Filter
    if (searchQuery) {
      result = result.filter(book => 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredBooks(result);
  }, [searchQuery, selectedCategory, books]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <div className="bg-white border-b border-purple-50 pt-32 pb-12 px-6">
        <div className="max-w-7xl mx-auto text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Book Store</span>
          </h1>
          <p className="text-gray-500 max-w-2xl font-medium text-lg italic">
            "A reader lives a thousand lives before he dies..."
          </p>
        </div>
      </div>

      <div className="sticky top-[70px] z-30 bg-white/80 backdrop-blur-xl border-b border-purple-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col lg:flex-row gap-6 items-center justify-between">
          <div className="relative w-full lg:w-1/3">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" size={20} />
            <input 
              type="text"
              placeholder="Search by title, author or genre..."
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-purple-50 focus:ring-4 focus:ring-purple-100 focus:bg-white rounded-2xl text-sm font-medium transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-6 py-2.5 rounded-xl text-sm font-black whitespace-nowrap transition-all duration-300 border ${
                selectedCategory === "All" 
                ? "bg-purple-600 text-white shadow-lg shadow-purple-200 border-purple-600" 
                : "bg-white text-gray-500 hover:bg-purple-50 border-purple-50"
              }`}
            >
              All Books
            </button>
            
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-6 py-2.5 rounded-xl text-sm font-black whitespace-nowrap transition-all duration-300 border ${
                  selectedCategory === cat.name 
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-200 border-purple-600" 
                  : "bg-white text-gray-500 hover:bg-purple-50 border-purple-50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-600 rounded-lg text-white">
                <LayoutGrid size={18} />
            </div>
            <p className="text-gray-900 font-black text-sm uppercase tracking-widest">
              Results ({filteredBooks.length})
            </p>
          </div>
          
          <div className="flex items-center gap-4">
              <span className="hidden md:block text-xs font-bold text-gray-400 uppercase tracking-tighter">Sort by:</span>
              <button className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-white px-4 py-2.5 rounded-xl border border-purple-50 shadow-sm hover:border-purple-200 transition-all">
                Newest First <ChevronDown size={16} className="text-purple-600" />
              </button>
          </div>
        </div>

        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10">
            {filteredBooks.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-40 text-center bg-white rounded-[3rem] border-2 border-dashed border-purple-100">
            <div className="bg-purple-50 p-8 rounded-full mb-6 animate-bounce">
               <Search size={48} className="text-purple-400" />
            </div>
            <h3 className="text-2xl font-black text-gray-800 uppercase tracking-tight">No match found</h3>
            <p className="text-gray-400 mt-2 font-medium max-w-xs mx-auto">We couldn't find any books matching "{searchQuery || selectedCategory}".</p>
            <button 
                onClick={() => {setSelectedCategory("All"); setSearchQuery("")}}
                className="mt-8 bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-purple-600 transition-colors shadow-xl"
            >
                Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;