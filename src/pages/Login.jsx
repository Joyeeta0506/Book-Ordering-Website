import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock, ShieldCheck, User, ArrowRight, Sparkles } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isAdmin 
      ? 'https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/admin/admin-login' 
      : 'https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/auth/login';

    try {
      const res = await axios.post(endpoint, formData);
      if (res.data.success) {
        localStorage.clear();
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        
        if (res.data.user.role === 'admin') {
          window.location.href = '/admin'; 
        } else {
          window.location.href = '/'; 
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-purple-100 p-8 md:p-12 border border-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-100 rounded-full blur-3xl opacity-50"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3 bg-purple-50 rounded-2xl mb-4 text-purple-600">
              <Sparkles size={28} />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-500 font-medium">Please enter your details to sign in</p>
          </div>
          <div className="bg-gray-100/50 p-1.5 rounded-2xl flex mb-8">
            <button 
              onClick={() => setIsAdmin(false)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${!isAdmin ? 'bg-white shadow-md text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <User size={16} /> User
            </button>
            <button 
              onClick={() => setIsAdmin(true)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${isAdmin ? 'bg-white shadow-md text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <ShieldCheck size={16} /> Admin
            </button>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors" size={18} />
                <input 
                  type="email" 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-transparent border-2 rounded-2xl outline-none focus:bg-white focus:border-purple-200 transition-all text-sm"
                  placeholder="name@company.com"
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
                  placeholder="••••••••"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required 
                />
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-purple-200 transition-all active:scale-95 group">
              Sign In {isAdmin ? 'as Admin' : ''}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {!isAdmin && (
            <p className="mt-8 text-center text-sm text-gray-500">
              New to BookVerse? <Link to="/register" className="text-purple-600 font-bold hover:underline">Create an account</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;