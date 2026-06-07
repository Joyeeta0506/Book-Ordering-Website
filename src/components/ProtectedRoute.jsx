import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    // Debugging ke liye console mein dekhein kya aa raha hai
    console.log("Current User:", user);

    // Agar token nahi hai ya role 'admin' nahi hai
    if (!token || user?.role !== 'admin') {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;