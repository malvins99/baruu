import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Star, Clock, Plus, Minus, ChevronLeft, ShoppingBag, ShieldCheck, Tag, Loader2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const RestaurantMenu = () => {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart, updateQuantity, cartItems } = useCart();

    useEffect(() => {
        fetchRestaurant();
    }, [id]);

    const fetchRestaurant = async () => {
        setLoading(true);
        try {
            const docRef = doc(db, "restaurants", id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setRestaurant({ id: docSnap.id, ...docSnap.data() });
            } else {
                console.log("No such restaurant!");
            }
        } catch (error) {
            console.error("Error fetching restaurant:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
            </div>
        );
    }

    if (!restaurant) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
                <div className="bg-gray-100 p-8 rounded-full mb-6">
                    <X className="w-16 h-16 text-gray-400" />
                </div>
                <h2 className="text-3xl font-black text-secondary mb-4">Restaurant Not Found</h2>
                <Link to="/" className="btn-primary px-10">Back to Home</Link>
            </div>
        );
    }

    const getItemQuantity = (itemId) => {
        const item = cartItems.find(i => i.id === itemId);
        return item ? item.quantity : 0;
    };

    const handleAddToCart = (item) => {
        addToCart(item);
        toast.success(`Added ${item.name}`, {
            icon: '😋',
            style: {
                borderRadius: '20px',
                background: '#2f3542',
                color: '#fff',
                fontWeight: 'bold'
            }
        });
    };

    const categories = [...new Set(restaurant.menu.map(item => item.category))];

    return (
        <div className="min-h-screen bg-gray-50 pb-32">
            {/* Header / Banner */}
            <div className="relative h-[400px] overflow-hidden">
                <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent"></div>
                <Link
                    to="/"
                    className="absolute top-8 left-8 bg-white/10 backdrop-blur-xl text-white p-3 rounded-2xl hover:bg-white hover:text-primary transition-all z-10 border border-white/20"
                >
                    <ChevronLeft className="w-6 h-6" />
                </Link>
                <div className="absolute bottom-12 left-8 right-8 text-white max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap items-center gap-4 mb-4"
                    >
                        <span className="bg-primary text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg shadow-primary/30 flex items-center gap-2 italic">
                            <Tag className="w-3.5 h-3.5" />
                            {restaurant.offer}
                        </span>
                        <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur px-3 py-1.5 rounded-xl text-sm font-bold border border-white/10">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            {restaurant.rating}
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur px-3 py-1.5 rounded-xl text-sm font-bold border border-white/10">
                            <Clock className="w-4 h-4 text-primary" />
                            {restaurant.deliveryTime}
                        </div>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-black mb-4 tracking-tighter"
                    >
                        {restaurant.name}
                    </motion.h1>
                    <p className="text-gray-300 font-bold text-lg md:text-2xl italic">{restaurant.cuisine}</p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 md:px-8 -mt-10 relative z-10">
                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-secondary/5 border border-gray-100">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                        <div>
                            <h2 className="text-3xl font-black text-secondary mb-1">Our Menu</h2>
                            <p className="text-gray-400 font-medium">Choose from {restaurant.menu.length} delicious items</p>
                        </div>

                        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                            {categories.map(cat => (
                                <span key={cat} className="whitespace-nowrap bg-gray-50 text-gray-400 font-bold px-4 py-2 rounded-xl text-xs border border-gray-100">
                                    {cat}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        {restaurant.menu.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="flex flex-col md:flex-row items-center gap-6 pb-8 border-b border-gray-100 last:border-0 group"
                            >
                                <div className="relative w-full md:w-48 h-48 flex-shrink-0 overflow-hidden rounded-[2rem]">
                                    <img
                                        src={item.image}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        alt={item.name}
                                    />
                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 inline-block italic bg-primary/5 px-2 py-0.5 rounded-md">
                                        {item.category}
                                    </span>
                                    <h4 className="text-2xl font-black text-secondary mb-2 group-hover:text-primary transition-colors leading-tight">{item.name}</h4>
                                    <p className="text-gray-400 text-sm font-medium mb-4 leading-relaxed line-clamp-2">
                                        Freshly prepared with authentic ingredients and the secret spices of {restaurant.name}.
                                    </p>
                                    <div className="flex items-center justify-center md:justify-start gap-4">
                                        <p className="text-secondary font-black text-2xl tracking-tighter">₹{item.price}</p>
                                        {item.price > 400 && <span className="text-[10px] bg-amber-100 text-amber-600 font-black px-2 py-1 rounded-full italic">BESTSELLER</span>}
                                    </div>
                                </div>

                                <div className="flex-shrink-0">
                                    <AnimatePresence mode="wait">
                                        {getItemQuantity(item.id) > 0 ? (
                                            <motion.div
                                                key="qty"
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0.8, opacity: 0 }}
                                                className="flex items-center bg-secondary text-white rounded-[1.5rem] p-1.5 gap-6 shadow-xl shadow-secondary/20 border border-secondary"
                                            >
                                                <button
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                    className="p-2 hover:bg-white/10 rounded-xl transition-all"
                                                >
                                                    <Minus className="w-5 h-5" />
                                                </button>
                                                <span className="font-black text-lg w-4 text-center">{getItemQuantity(item.id)}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                    className="p-2 hover:bg-white/10 rounded-xl transition-all"
                                                >
                                                    <Plus className="w-5 h-5" />
                                                </button>
                                            </motion.div>
                                        ) : (
                                            <motion.button
                                                key="add"
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0.8, opacity: 0 }}
                                                onClick={() => handleAddToCart(item)}
                                                className="bg-primary text-white font-black px-12 py-4 rounded-[1.5rem] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/30 flex items-center gap-2 group/btn"
                                            >
                                                ADD
                                                <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition-transform" />
                                            </motion.button>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-16 pt-12 border-t border-gray-100 flex flex-col items-center text-center">
                        <ShieldCheck className="w-12 h-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold text-secondary mb-2">Safe & Hygienic Delivery</h3>
                        <p className="text-gray-400 max-w-sm font-medium">We ensure zero-contact delivery and follow all safety protocols in our kitchens.</p>
                    </div>
                </div>
            </div>

            {/* Floating Cart Button (Mobile) */}
            <AnimatePresence>
                {cartItems.length > 0 && (
                    <motion.div
                        initial={{ y: 100 }}
                        animate={{ y: 0 }}
                        exit={{ y: 100 }}
                        className="fixed bottom-8 left-4 right-4 z-50 md:hidden"
                    >
                        <Link to="/cart" className="bg-primary text-white p-5 rounded-[2rem] flex items-center justify-between shadow-2xl shadow-primary/40 font-black">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="w-6 h-6" />
                                <span>{cartItems.length} ITEM{cartItems.length > 1 ? 'S' : ''} ADDED</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>VIEW CART</span>
                                <ChevronLeft className="w-5 h-5 rotate-180" />
                            </div>
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RestaurantMenu;
