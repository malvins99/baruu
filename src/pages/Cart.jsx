import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ChevronLeft, ShoppingBag, Ticket, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import toast from 'react-hot-toast';

const Cart = () => {
    const {
        cartItems,
        updateQuantity,
        removeFromCart,
        subtotal,
        tax,
        total,
        discount,
        appliedCoupon,
        applyCoupon
    } = useCart();
    const navigate = useNavigate();
    const [couponInput, setCouponInput] = useState('');
    const [availableOffers, setAvailableOffers] = useState([]);

    useEffect(() => {
        fetchOffers();
    }, []);

    const fetchOffers = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "offers"));
            const offersData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setAvailableOffers(offersData);
        } catch (error) {
            console.error("Error fetching offers:", error);
        }
    };

    const handleApplyCoupon = () => {
        const found = availableOffers.find(o => o.code.toLowerCase() === couponInput.toLowerCase());
        if (found) {
            try {
                applyCoupon(found);
                toast.success(`Coupon ${found.code} applied!`);
                setCouponInput('');
            } catch (err) {
                toast.error(err.message);
            }
        } else {
            toast.error("Invalid coupon code");
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
                <div className="bg-gray-100 p-8 rounded-full mb-6 relative">
                    <ShoppingBag className="w-16 h-16 text-gray-400" />
                    <div className="absolute -top-2 -right-2 bg-primary w-8 h-8 rounded-full flex items-center justify-center text-white font-bold animate-pulse">0</div>
                </div>
                <h2 className="text-3xl font-black text-secondary mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet. Go ahead and explore top restaurants!</p>
                <Link to="/" className="btn-primary flex items-center gap-2 px-10 py-4 rounded-2xl">
                    <ChevronLeft className="w-5 h-5" />
                    Browse Restaurants
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
            <div className="flex items-center gap-4 mb-10">
                <Link to="/" className="p-3 hover:bg-white hover:shadow-md rounded-2xl transition-all border border-transparent hover:border-gray-100">
                    <ChevronLeft className="w-6 h-6" />
                </Link>
                <h1 className="text-4xl font-black text-secondary">My Cart <span className="text-gray-300 text-2xl font-medium ml-2">({cartItems.length})</span></h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Items List */}
                <div className="lg:col-span-2 space-y-6">
                    <AnimatePresence>
                        {cartItems.map((item) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                key={item.id}
                                className="bg-white rounded-[2.5rem] p-6 flex items-center gap-6 shadow-sm border border-gray-100 group"
                            >
                                <img src={item.image} className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-[1.5rem] shadow-inner" alt={item.name} />
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-secondary mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                                    <p className="text-primary font-black text-lg">₹{item.price}</p>
                                </div>

                                <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                                    <div className="flex items-center bg-gray-50 rounded-2xl p-1 gap-4 border border-gray-100">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="p-2 hover:bg-white rounded-xl transition-all text-gray-600 hover:text-primary shadow-inner"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="font-black text-secondary w-6 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="p-2 hover:bg-white rounded-xl transition-all text-gray-600 hover:text-primary shadow-inner"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="space-y-6 sticky top-32">
                        {/* Coupon Section */}
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-2 mb-4">
                                <Ticket className="w-5 h-5 text-primary rotate-45" />
                                <h3 className="font-bold text-secondary italic uppercase tracking-wider">Apply Coupon</h3>
                            </div>
                            <div className="flex gap-2 mb-4">
                                <input
                                    type="text"
                                    placeholder="Enter code..."
                                    className="flex-1 bg-gray-50 border-2 border-transparent focus:border-primary/20 rounded-xl px-4 py-3 outline-none font-bold uppercase"
                                    value={couponInput}
                                    onChange={(e) => setCouponInput(e.target.value)}
                                />
                                <button
                                    onClick={handleApplyCoupon}
                                    className="bg-secondary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary transition-all shadow-lg shadow-secondary/10"
                                >
                                    APPLY
                                </button>
                            </div>

                            {appliedCoupon && (
                                <div className="bg-green-50 text-green-600 px-4 py-2 rounded-xl flex items-center justify-between font-bold text-sm">
                                    <span className="flex items-center gap-2">
                                        <Ticket className="w-4 h-4" /> {appliedCoupon} APPLIED
                                    </span>
                                </div>
                            )}

                            <div className="mt-4 flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                                {availableOffers.slice(0, 3).map(o => (
                                    <button
                                        key={o.id}
                                        onClick={() => setCouponInput(o.code)}
                                        className="whitespace-nowrap bg-primary/5 text-primary text-[10px] font-black px-3 py-1.5 rounded-lg border border-primary/10 border-dashed"
                                    >
                                        USE {o.code}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Summary Details */}
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-secondary/5 border border-gray-50">
                            <h2 className="text-2xl font-black text-secondary mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-500 font-bold">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 font-bold">
                                    <span>Tax (18% GST)</span>
                                    <span>₹{tax.toFixed(2)}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-green-500 font-black">
                                        <span>Discount</span>
                                        <span>-₹{discount.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-gray-500 font-bold">
                                    <span>Delivery</span>
                                    <span className="text-green-500">FREE</span>
                                </div>
                                <div className="h-px bg-gray-100 my-4"></div>
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Grand Total</p>
                                        <span className="text-4xl font-black text-secondary">₹{total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/payment')}
                                className="w-full btn-primary py-5 text-xl font-black rounded-3xl shadow-2xl shadow-primary/30"
                            >
                                Checkout Now
                            </button>
                            <p className="text-center text-gray-400 text-xs font-medium mt-6 flex items-center justify-center gap-1">
                                Safe and secure payments only.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
