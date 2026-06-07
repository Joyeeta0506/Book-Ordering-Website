import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Package, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  ShoppingBag, 
  MapPin, 
  Calendar,
  CreditCard,
  Loader2
} from 'lucide-react';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }
        console.log('tokentoken',token)

        const res = await axios.get('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/orders/myorders', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setOrders(res.data.orders);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <Loader2 className="animate-spin text-purple-600" size={40} />
        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading your history...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
              <Package className="text-purple-600" size={36} /> My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Order History</span>
            </h1>
            <p className="text-slate-400 mt-2 font-medium">Manage and track your recent book purchases</p>
          </div>
          <Link to="/shop" className="bg-white px-6 py-3 rounded-2xl text-sm font-bold border border-purple-100 shadow-sm hover:shadow-md transition-all flex items-center gap-2">
            <ShoppingBag size={18} className="text-purple-600" /> Continue Shopping
          </Link>
        </div>
        {orders.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[3.5rem] border-2 border-dashed border-purple-100">
            <div className="bg-purple-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
               <Package size={40} className="text-purple-200" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">No orders yet</h2>
            <p className="text-slate-400 mt-2">Your purchase history will appear here once you place an order.</p>
            <button onClick={() => navigate('/shop')} className="mt-8 bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-purple-600 transition-all">
              Go to Bookstore
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-[2.5rem] border border-purple-50 shadow-sm overflow-hidden hover:shadow-xl hover:shadow-purple-50 transition-all duration-500 group">
                <div className="bg-slate-50/50 p-6 md:px-10 flex flex-wrap justify-between items-center gap-4 border-b border-purple-50">
                  <div className="flex items-center gap-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Placed</p>
                      <p className="text-sm font-bold text-slate-700 flex items-center gap-2">
                        <Calendar size={14} className="text-purple-400" />
                        {new Date(order.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Amount</p>
                      <p className="text-sm font-black text-purple-600">₹{order.totalPrice}</p>
                    </div>
                  </div>
                  
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${
                    order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${order.status === 'Delivered' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                    {order.status}
                  </div>
                </div>

                <div className="p-8 md:px-10 flex flex-col lg:flex-row justify-between gap-10">
                  <div className="flex-1 space-y-6">
                    {order.orderItems.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-6 group/item">
                        <div className="w-16 h-24 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0 shadow-sm border border-purple-50 group-hover/item:scale-105 transition-transform">
                          <img src={`https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/uploads/${item.image}`} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-base leading-tight line-clamp-1">{item.title}</h4>
                          <p className="text-xs text-slate-400 font-medium mt-1 uppercase">Quantity: {item.quantity}</p>
                          <p className="text-slate-900 font-black text-sm mt-2">₹{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="lg:w-72 space-y-6 border-t lg:border-t-0 lg:border-l border-purple-50 pt-6 lg:pt-0 lg:pl-10">
                    <div className="space-y-3">
                       <h5 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Ship To</h5>
                       <div className="flex gap-2">
                          <MapPin size={16} className="text-purple-400 flex-shrink-0" />
                          <p className="text-xs font-medium text-slate-500 leading-relaxed italic text-justify">
                            {order.shippingAddress.address}, {order.shippingAddress.city} <br/>
                            <span className="text-slate-900 font-bold not-italic">Ph: {order.shippingAddress.phone}</span>
                          </p>
                       </div>
                    </div>

                    <div className="space-y-3">
                       <h5 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Payment</h5>
                       <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold bg-emerald-50 px-3 py-1.5 rounded-lg w-fit">
                          <CreditCard size={14} />  UPI (PAID)
                       </div>
                    </div>

                    <button className="w-full flex items-center justify-between text-xs font-black text-slate-400 hover:text-purple-600 transition-colors uppercase tracking-widest pt-4 group/btn">
                       Invoice Details <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
        <div className="mt-20 text-center">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Academic Session 2023-2026</p>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;