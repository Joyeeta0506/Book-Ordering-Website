import React from 'react';
import { BookText, Share2, MessageCircle, Send, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100 w-full">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2 font-black text-2xl">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-xl">
              <BookText className="text-white" size={24} />
            </div>
            <span>Book<span className="text-purple-600">Verse</span></span>
          </div>
          <p className="text-gray-500 leading-relaxed">
            Making world-class literature accessible to everyone, everywhere.
          </p>
          <div className="flex gap-4">
            <button className="p-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-600 hover:text-white transition-all">
              <Share2 size={20} />
            </button>
            <button className="p-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-600 hover:text-white transition-all">
              <MessageCircle size={20} />
            </button>
            <button className="p-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-600 hover:text-white transition-all">
              <Send size={20} />
            </button>
          </div>
        </div>

       
        <div>
          <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-widest">Support</h4>
          <ul className="space-y-4 text-gray-500 font-medium">
            <li className="hover:text-purple-600 cursor-pointer transition-colors">Help Center</li>
            <li className="hover:text-purple-600 cursor-pointer transition-colors">Shipping Policy</li>
            <li className="hover:text-purple-600 cursor-pointer transition-colors">Contact</li>
          </ul>
        </div>

        {/* Newsletter Section */}
        <div className="col-span-1 md:col-span-2 space-y-6">
          <h4 className="font-bold text-gray-900 mb-6 uppercase text-sm tracking-widest">Newsletter</h4>
          <p className="text-gray-500 text-sm">Subscribe to get the latest updates and offers.</p>
          <div className="relative max-w-md">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full pl-4 pr-14 py-3.5 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-purple-100 transition-all" 
            />
            <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-purple-600 text-white px-4 rounded-lg hover:bg-purple-700 transition-colors">
              <Mail size={20} />
            </button>
          </div>
        </div>

      </div>

      {/* Copyright Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-50 text-center">
        <p className="text-gray-400 text-xs font-medium">
          © {new Date().getFullYear()} BookVerse. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;