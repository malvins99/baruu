import { createContext, useContext, useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cartItems, setCartItems] = useState([]);
    const [discount, setDiscount] = useState(0);
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initial load: Load from Firestore if user, else localStorage
    useEffect(() => {
        const loadCart = async () => {
            if (user) {
                try {
                    const docRef = doc(db, "carts", user.uid);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        setCartItems(docSnap.data().items || []);
                    } else {
                        // Check localStorage for guest cart to migrate
                        const savedCart = localStorage.getItem('foodkart_cart');
                        setCartItems(savedCart ? JSON.parse(savedCart) : []);
                    }
                } catch (error) {
                    console.error("Error loading cart from Firebase:", error);
                }
            } else {
                const savedCart = localStorage.getItem('foodkart_cart');
                setCartItems(savedCart ? JSON.parse(savedCart) : []);
            }
            setLoading(false);
        };
        loadCart();
    }, [user]);

    // Save cart whenever it changes
    useEffect(() => {
        if (loading) return;

        const saveCart = async () => {
            if (user) {
                try {
                    await setDoc(doc(db, "carts", user.uid), {
                        items: cartItems,
                        updatedAt: new Date()
                    });
                } catch (error) {
                    console.error("Error saving cart to Firebase:", error);
                }
            } else {
                localStorage.setItem('foodkart_cart', JSON.stringify(cartItems));
            }
        };

        const timer = setTimeout(saveCart, 500); // Debounce saves
        return () => clearTimeout(timer);
    }, [cartItems, user, loading]);

    const addToCart = (item) => {
        setCartItems(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(i => i.id !== id));
    };

    const updateQuantity = (id, amount) => {
        setCartItems(prev => prev.map(i => {
            if (i.id === id) {
                const newQty = i.quantity + amount;
                return newQty > 0 ? { ...i, quantity: newQty } : i;
            }
            return i;
        }));
    };

    const clearCart = () => {
        setCartItems([]);
        setDiscount(0);
        setAppliedCoupon(null);
    };

    const applyCoupon = (coupon) => {
        const sub = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        let discAmount = 0;
        if (coupon.type === 'percent') {
            discAmount = (sub * coupon.value) / 100;
            if (coupon.max) discAmount = Math.min(discAmount, coupon.max);
        } else if (coupon.type === 'flat') {
            if (sub >= coupon.min) {
                discAmount = coupon.value;
            } else {
                throw new Error(`Minimum order amount for this coupon is ₹${coupon.min}`);
            }
        }
        setDiscount(discAmount);
        setAppliedCoupon(coupon.code);
    };

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const tax = subtotal * 0.18; // 18% GST
    const total = Math.max(0, subtotal + tax - discount);

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            applyCoupon,
            discount,
            appliedCoupon,
            subtotal,
            tax,
            total,
            loading
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
