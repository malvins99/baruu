import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, User, Menu as MenuIcon, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { cartItems } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass sticky top-0 z-50 px-4 md:px-12 py-5 flex items-center justify-between mx-4 my-2 rounded-3xl border border-white/50 shadow-2xl shadow-black/5 mt-4">
            <Link to="/" className="text-3xl font-black text-secondary flex items-center gap-2 group">
                <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="bg-primary text-white p-2 rounded-2xl shadow-lg shadow-primary/30"
                >
                    <Zap className="w-6 h-6 fill-white" />
                </motion.div>
                <span className="tracking-tighter group-hover:text-primary transition-colors">FoodKart</span>
            </Link>

            <div className="flex items-center gap-4 md:gap-8">
                <Link to="/cart" className="relative group p-2.5 hover:bg-gray-100 rounded-2xl transition-all">
                    <ShoppingCart className="w-7 h-7 text-secondary group-hover:text-primary transition-colors" />
                    <AnimatePresence>
                        {cartCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full shadow-lg shadow-primary/40 border-2 border-white"
                            >
                                {cartCount}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </Link>

                {user ? (
                    <div className="flex items-center gap-2">
                        <div className="hidden sm:flex flex-col items-end mr-2">
                            <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Gourmet User</span>
                            <span className="text-sm font-black text-secondary">{user.displayName || 'User'}</span>
                        </div>
                        <div className="relative group">
                            <button className="bg-secondary text-white p-3 rounded-2xl hover:bg-primary transition-all shadow-xl shadow-secondary/20">
                                <User className="w-5 h-5" />
                            </button>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="p-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all border border-red-100"
                            title="Logout"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <Link to="/login" className="text-sm font-black text-secondary hover:text-primary px-4 py-2">LOG IN</Link>
                        <Link to="/signup" className="btn-primary text-sm px-8 py-3 rounded-2xl shadow-primary/30">JOIN NOW</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
