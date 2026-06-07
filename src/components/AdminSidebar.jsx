import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Tags, 
  ShoppingCart, 
  Users, 
  LogOut,
  ChevronRight
} from 'lucide-react';

const AdminSidebar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { name: 'Manage Books', icon: <BookOpen size={20} />, path: '/admin/books' },
    { name: 'Categories', icon: <Tags size={20} />, path: '/admin/categories' },
    { name: 'Orders', icon: <ShoppingCart size={20} />, path: '/admin/orders' },
    { name: 'Users', icon: <Users size={20} />, path: '/admin/users' },
  ];

  return (
    <div className="w-64 bg-slate-900 min-h-screen text-white flex flex-col sticky top-0">
      <div className="p-6 border-b border-slate-800">
        <h2 className="text-2xl font-extrabold text-blue-500 tracking-wider">
          BOOKVERSE <span className="text-white text-sm block font-normal">Admin Panel</span>
        </h2>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
              isActive(item.path) 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </div>
            {isActive(item.path) && <ChevronRight size={16} />}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <Link 
          to="/login" 
          className="flex items-center gap-3 p-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Exit Admin</span>
        </Link>
      </div>
    </div>
  );
};

export default AdminSidebar;