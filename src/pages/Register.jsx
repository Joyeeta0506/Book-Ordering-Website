import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock, ArrowRight, BookOpen } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/auth/register', formData);
      alert("Account created successfully!");
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-purple-100 p-8 md:p-12 border border-white">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-pink-50 rounded-2xl mb-4 text-pink-600">
            <BookOpen size={28} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">Create Account</h2>
          <p className="text-gray-500 font-medium">Start your reading journey today</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors" size={18} />
              <input 
                type="text" 
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent border-2 rounded-2xl outline-none focus:bg-white focus:border-purple-200 transition-all text-sm"
                placeholder="John Doe"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors" size={18} />
              <input 
                type="email" 
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent border-2 rounded-2xl outline-none focus:bg-white focus:border-purple-200 transition-all text-sm"
                placeholder="name@example.com"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required 
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors" size={18} />
              <input 
                type="password" 
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent border-2 rounded-2xl outline-none focus:bg-white focus:border-purple-200 transition-all text-sm"
                placeholder="Min. 8 characters"
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required 
              />
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-purple-200 transition-all active:scale-95 group">
            Register Now
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          Already have an account? <Link to="/login" className="text-purple-600 font-bold hover:underline">Sign In here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;