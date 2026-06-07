

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminSidebar from './components/AdminSidebar';
import ManageBooks from './pages/admin/ManageBooks';
import ManageCategories from './pages/admin/ManageCategories';
import AdminDashboard from './pages/admin/AdminDashboard';
import Shop from './pages/Shop';
import About from './pages/About';
import ManageUsers from './components/ManageUsers';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import Wishlist from './pages/Wishlist';
import { WishlistProvider } from './context/WishlistContext';
import ProtectedRoute from './components/ProtectedRoute';
import ManageOrders from './pages/admin/ManageOrders';
import BookDetails from './BookDetails';
import Footer from './components/Footer';

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Router>
          <Routes>
            <Route path="/" element={<><Navbar /><Home />    <Footer/>
            </>} />
            <Route path="/shop" element={<><Navbar /><Shop />  <Footer/></>} />
            <Route path="/about" element={<><Navbar /><About />  <Footer/></>} />
            <Route path="/cart" element={<><Navbar /><Cart />  <Footer/></>} />
            <Route path="/checkout" element={<><Navbar /><Checkout />  <Footer/></>} />
            <Route path="/my-orders" element={<><Navbar /><MyOrders />  <Footer/></>} />
            <Route path="/wishlist" element={<><Navbar /><Wishlist />  <Footer/></>} />
            <Route path="/book/:id" element={<><Navbar /><BookDetails />  <Footer/></>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute>
                  <div className="flex min-h-screen">
                    <AdminSidebar />
                    <div className="flex-1 bg-gray-50">
                      <Routes>
                        <Route path="/" element={<AdminDashboard />} />
                        <Route path="books" element={<ManageBooks />} />
                        <Route path="categories" element={<ManageCategories />} />
                        <Route path="users" element={<ManageUsers />} />
                        <Route path="orders" element={<ManageOrders />} />
                      </Routes>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;