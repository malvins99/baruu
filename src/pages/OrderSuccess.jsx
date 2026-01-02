import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Home, PackageCheck, Star, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';

const OrderSuccess = () => {
    const { clearCart, cartItems, total, subtotal, tax, discount } = useCart();
    const { user } = useAuth();
    const [isSaving, setIsSaving] = useState(true);
    const [orderId, setOrderId] = useState('');

    // We take a snapshot of cart items because clearCart will empty them
    const [summaryItems] = useState([...cartItems]);

    useEffect(() => {
        saveOrder();
    }, []);

    const saveOrder = async () => {
        if (summaryItems.length === 0) {
            setIsSaving(false);
            return;
        }

        try {
            const orderData = {
                userId: user?.uid || 'guest',
                userName: user?.displayName || 'Guest',
                items: summaryItems,
                subtotal,
                tax,
                discount,
                total,
                status: 'confirmed',
                createdAt: serverTimestamp()
            };

            const docRef = await addDoc(collection(db, "orders"), orderData);
            setOrderId(docRef.id);

            // Fire confetti!
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ff4757', '#ffffff', '#2f3542']
            });

            clearCart();
        } catch (error) {
            console.error("Error saving order:", error);
            toast.error("Order placed but failed to sync with database.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isSaving) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-secondary font-black text-xl">Confirming your order...</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="mb-8 flex justify-center"
            >
                <div className="bg-green-100 p-6 rounded-full">
                    <CheckCircle2 className="w-24 h-24 text-green-500" />
                </div>
            </motion.div>

            <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-5xl font-black text-secondary mb-4"
            >
                Order Confirmed!
            </motion.h1>
            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-500 text-xl font-medium mb-12"
            >
                Your delicious food is being prepared. ID: <span className="text-primary font-bold">#{orderId.slice(0, 8)}</span>
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto mb-12">
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
                >
                    <div className="flex items-center gap-2 mb-4 text-primary font-bold">
                        <PackageCheck className="w-5 h-5" />
                        Delivery Details
                    </div>
                    <p className="font-bold text-secondary">Estimated Delivery</p>
                    <p className="text-gray-500">25 - 40 Minutes</p>
                    <p className="mt-4 font-bold text-secondary">Address</p>
                    <p className="text-gray-500">123 Food Street, Tasty Neighborhood, Flavor Town</p>
                </motion.div>

                <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
                >
                    <div className="flex items-center gap-2 mb-4 text-amber-500 font-bold">
                        <Star className="w-5 h-5" />
                        Order Summary
                    </div>
                    <div className="space-y-2 max-h-24 overflow-y-auto pr-2 custom-scrollbar">
                        {summaryItems.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                                <span className="text-gray-600 font-medium">x{item.quantity} {item.name}</span>
                                <span className="text-secondary font-bold">₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t mt-4 pt-4 flex justify-between items-center">
                        <span className="font-black text-secondary">Total Paid</span>
                        <span className="text-primary font-black text-xl">₹{total.toFixed(2)}</span>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
            >
                <Link
                    to="/"
                    className="btn-primary inline-flex items-center gap-2 px-10 py-4 text-lg rounded-2xl shadow-xl shadow-primary/25"
                >
                    <Home className="w-5 h-5" />
                    Back to Home
                </Link>
            </motion.div>
        </div>
    );
};

export default OrderSuccess;
