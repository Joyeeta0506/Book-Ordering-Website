import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // 1. Initial State: LocalStorage se data uthana (taaki refresh pe cart na ude)
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // 2. LocalStorage Sync: Jab bhi cart change ho, use save karein
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    // 3. Add to Cart: Agar book pehle se hai toh quantity badhao, warna nayi add karo
    const addToCart = (book) => {
        setCart((prevCart) => {
            const isExisting = prevCart.find(item => item._id === book._id);
            if (isExisting) {
                return prevCart.map(item =>
                    item._id === book._id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            // Nayi book add karte waqt quantity 1 set karna
            return [...prevCart, { ...book, quantity: 1 }];
        });
    };

    // 4. Remove from Cart: Item ko cart se delete karna
    const removeFromCart = (id) => {
        setCart(prevCart => prevCart.filter(item => item._id !== id));
    };

    // 5. Update Quantity: + aur - buttons ke liye logic
    const updateQuantity = (id, type) => {
        setCart(prevCart => prevCart.map(item => {
            if (item._id === id) {
                const newQty = type === 'inc' ? item.quantity + 1 : item.quantity - 1;
                // Quantity 1 se kam nahi honi chahiye
                return { ...item, quantity: newQty > 0 ? newQty : 1 };
            }
            return item;
        }));
    };

    // 6. Clear Cart: Order hone ke baad ya manual reset ke liye
    const clearCart = () => {
        setCart([]);
        localStorage.removeItem('cart');
    };

    // 7. Calculations: Total price aur total items count
    const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <CartContext.Provider value={{ 
            cart, 
            addToCart, 
            removeFromCart, 
            updateQuantity, 
            totalPrice, 
            totalItems,
            clearCart 
        }}>
            {children}
        </CartContext.Provider>
    );
};

// Custom Hook for easy use
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
};