import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  CheckCircle, 
  Loader2, 
  CreditCard, 
  MapPin, 
  Phone, 
  ArrowLeft, 
  ShieldCheck, 
  Truck 
} from 'lucide-react';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // Step 1: Shipping, 2: Payment, 3: Success
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    phone: '',
    pincode: ''
  });

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0 && step !== 3) {
      navigate('/shop');
    }
    // Auth Check: Redirect to login if token not present
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [cart, navigate, step]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
        const token = localStorage.getItem('token');
        
        // --- DATA MAPPING START ---
        // Backend expects 'book' field for the ID, so we map '_id' to 'book'
        const mappedOrderItems = cart.map(item => ({
            title: item.title,
            quantity: item.quantity,
            image: item.image,
            price: item.price,
            book: item._id // Yahan hum '_id' ko 'book' field mein daal rahe hain
        }));
        // --- DATA MAPPING END ---

        const orderData = {
            orderItems: mappedOrderItems, // mapped data bhej rahe hain
            shippingAddress: {
                address: formData.address,
                city: formData.city,
                phone: formData.phone
            },
            totalPrice: totalPrice
        };

        await axios.post('https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/api/orders', orderData, {
            headers: { Authorization: `Bearer ${token}` }
        });

        setTimeout(() => {
            setLoading(false);
            setStep(3);
            clearCart();
        }, 2500);

    } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Order placing failed.");
        setLoading(false);
    }
};

  // --- UI: SUCCESS SCREEN ---
  if (step === 3) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-6">
        <div className="text-center space-y-8 max-w-md animate-in fade-in zoom-in duration-700">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-100 rounded-full scale-150 blur-2xl opacity-50"></div>
            <div className="relative bg-emerald-500 w-28 h-28 rounded-full flex items-center justify-center mx-auto text-white shadow-2xl shadow-emerald-200">
              <CheckCircle size={56} className="animate-bounce" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Order Placed!</h1>
            <p className="text-slate-500 mt-3 font-medium">Your transaction was successful. We are preparing your books for shipping.</p>
          </div>
          <div className="space-y-3 pt-4">
            <button 
              onClick={() => navigate('/my-orders')} 
              className="w-full bg-slate-900 text-white py-4 rounded-[1.5rem] font-bold hover:bg-purple-600 transition-all shadow-xl"
            >
              View Order History
            </button>
            <button 
              onClick={() => navigate('/shop')} 
              className="w-full text-slate-400 font-bold hover:text-purple-600 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 py-24 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8 space-y-8">
          
          <div className="flex items-center gap-4">
             <button onClick={() => navigate('/cart')} className="p-3 bg-white rounded-2xl text-slate-400 hover:text-purple-600 shadow-sm transition-all border border-purple-50">
                <ArrowLeft size={20} />
             </button>
             <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Checkout</h1>
                <p className="text-sm font-medium text-slate-400">Step {step} of 2</p>
             </div>
          </div>
          <div className="flex items-center gap-4 mb-8">
             <div className={`h-2 flex-1 rounded-full ${step >= 1 ? 'bg-purple-600' : 'bg-slate-200'}`}></div>
             <div className={`h-2 flex-1 rounded-full ${step >= 2 ? 'bg-purple-600' : 'bg-slate-200'}`}></div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl shadow-purple-50 border border-purple-50">
            {step === 1 ? (
              <div className="space-y-8 animate-in slide-in-from-left duration-500">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl"><MapPin size={24}/></div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">Shipping Address</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-2">Full Street Address</label>
                    <input name="address" required value={formData.address} onChange={handleInputChange} className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-purple-200 transition-all" placeholder="House no, Street name..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-2">City</label>
                    <input name="city" required value={formData.city} onChange={handleInputChange} className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-purple-200 transition-all" placeholder="Mumbai, Delhi etc." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-2">Mobile Number</label>
                    <input name="phone" type="tel" required value={formData.phone} onChange={handleInputChange} className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-purple-200 transition-all" placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-2">Pincode</label>
                    <input name="pincode" required value={formData.pincode} onChange={handleInputChange} className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-purple-200 transition-all" placeholder="000000" />
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if(formData.address && formData.city && formData.phone) setStep(2);
                    else alert("Please fill all details");
                  }} 
                  className="w-full bg-slate-900 text-white py-5 rounded-[1.8rem] font-black text-lg hover:bg-purple-600 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3"
                >
                  Go to Payment <ArrowLeft className="rotate-180" size={20} />
                </button>
              </div>
            ) : (
              /* --- PAYMENT FORM --- */
              <div className="space-y-8 animate-in slide-in-from-right duration-500">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-pink-50 text-pink-600 rounded-2xl"><CreditCard size={24}/></div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">Payment Method</h2>
                </div>

                <div className="p-8 border-2 border-purple-600 bg-purple-50/30 rounded-[2.5rem] relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-4 bg-purple-600 text-white text-[10px] font-black rounded-bl-2xl">SELECTED</div>
                   <div className="flex items-center gap-4">
                      <div className="bg-white p-4 rounded-2xl shadow-sm"><CreditCard className="text-purple-600"/></div>
                      <div>
                        <p className="font-black text-slate-800 uppercase tracking-wider text-sm">UPI / Credit / Debit Card</p>
                        <p className="text-xs text-slate-500 font-medium mt-1">Transaction secured by BookVerse Gateway</p>
                      </div>
                   </div>
                </div>

                <div className="bg-slate-50 p-6 rounded-3xl space-y-3">
                   <div className="flex justify-between items-center text-slate-400 text-sm font-bold uppercase">
                      <span>Order Subtotal</span>
                      <span className="text-slate-800">₹{totalPrice}</span>
                   </div>
                   <div className="flex justify-between items-center text-slate-400 text-sm font-bold uppercase">
                      <span>Delivery Fee</span>
                      <span className="text-emerald-500">FREE</span>
                   </div>
                   <div className="h-px bg-slate-200 my-2"></div>
                   <div className="flex justify-between items-center text-slate-900">
                      <span className="text-lg font-black tracking-tighter">Total Amount</span>
                      <span className="text-3xl font-black">₹{totalPrice}</span>
                   </div>
                </div>

                <div className="flex items-center gap-2 text-slate-400 text-[10px] uppercase font-black justify-center">
                   <ShieldCheck size={14} className="text-emerald-500" /> End-to-End Encrypted Transaction
                </div>

                <button 
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 rounded-[1.8rem] font-black text-xl hover:shadow-2xl hover:shadow-purple-200 transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? (
                    <><Loader2 className="animate-spin" /> Processing...</>
                  ) : (
                    <>Confirm & Pay ₹{totalPrice}</>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 sticky top-32 space-y-6">
           <div className="bg-white border border-purple-50 p-8 rounded-[2.5rem] shadow-sm">
              <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                <Truck size={20} className="text-purple-600"/> Summary ({cart.length})
              </h3>
              <div className="space-y-5 max-h-96 overflow-y-auto pr-2 no-scrollbar">
                {cart.map(item => (
                  <div key={item._id} className="flex gap-4 items-center">
                    <div className="w-14 h-20 bg-slate-50 rounded-xl overflow-hidden shadow-sm">
                      <img src={`https://book-ordering-system-backend-prxxy70fk-shikha230s-projects.vercel.app/uploads/${item.image}`} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex-1">
                       <p className="font-bold text-sm text-slate-800 line-clamp-1">{item.title}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase">{item.quantity} Qty</p>
                       <p className="text-purple-600 font-black text-sm mt-1">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
           </div>

           <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] text-white">
              <p className="text-[10px] font-black text-purple-400 uppercase mb-2">Student Discount Applied</p>
              <h4 className="text-lg font-bold">Free Academic Delivery</h4>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed opacity-70">As a part of college project initiative, delivery charges are waived for all orders.</p>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;