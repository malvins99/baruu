import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, ShieldCheck, AlertCircle, Loader2, ChevronLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Payment = () => {
    const { total } = useCart();
    const [amount, setAmount] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const navigate = useNavigate();

    const handlePayment = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Dummy payment verification logic
        setTimeout(() => {
            if (parseFloat(amount) === parseFloat(total.toFixed(2))) {
                toast.success("Payment Received!");
                navigate('/order-success');
            } else {
                toast.error(`Please enter the exact amount: ₹${total.toFixed(2)}`, {
                    style: { border: '2px solid #ff4757', color: '#ff4757', fontWeight: 'bold' }
                });
                setIsProcessing(false);
            }
        }, 2000);
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <button
                    onClick={() => navigate('/cart')}
                    className="flex items-center gap-2 text-gray-500 font-bold hover:text-primary mb-8 transition-colors"
                >
                    <ChevronLeft className="w-5 h-5" />
                    Back to Cart
                </button>

                <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-22 shadow-secondary/5 border border-gray-100">
                    <div className="flex items-center justify-between mb-10">
                        <h1 className="text-4xl font-black text-secondary tracking-tighter">Secure Payment</h1>
                        <div className="bg-primary/5 p-4 rounded-2xl">
                            <CreditCard className="w-8 h-8 text-primary" />
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-[2rem] p-8 mb-10 border border-gray-100/50 flex flex-col items-center text-center">
                        <p className="text-gray-400 font-black text-sm uppercase tracking-widest mb-2">Total Payable Amount</p>
                        <h2 className="text-5xl font-black text-secondary tracking-tighter">₹{total.toFixed(2)}</h2>
                    </div>

                    <form onSubmit={handlePayment} className="space-y-8">
                        <div className="space-y-4">
                            <label className="text-lg font-black text-secondary flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-green-500" />
                                Verification Payment
                            </label>
                            <p className="text-gray-400 text-sm font-medium">To simulate a real transaction, please enter the <span className="text-primary font-bold">exact total</span> displayed above to proceed.</p>
                            <input
                                type="number"
                                step="0.01"
                                placeholder="Enter amount here..."
                                className="w-full bg-gray-50 border-2 border-transparent focus:border-primary/20 focus:bg-white focus:ring-4 focus:ring-primary/5 rounded-[1.5rem] py-5 px-8 outline-none font-black text-2xl transition-all"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                required
                            />
                        </div>

                        <AnimatePresence mode="wait">
                            {isProcessing ? (
                                <motion.div
                                    key="loader"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="bg-secondary text-white w-full py-5 rounded-[1.5rem] font-black text-xl flex items-center justify-center gap-4 shadow-xl shadow-secondary/20"
                                >
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                    PROCESSING TRANSACTION...
                                </motion.div>
                            ) : (
                                <motion.button
                                    key="btn"
                                    type="submit"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="w-full btn-primary py-5 rounded-[1.5rem] font-black text-xl shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 group"
                                >
                                    CONFIRM & PAY NOW
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </form>

                    <div className="mt-12 flex items-center justify-center gap-6 opacity-40 grayscale group-hover:grayscale-0 transition-all">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" className="h-4" alt="Visa" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" className="h-6" alt="Mastercard" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" className="h-5" alt="Paypal" />
                    </div>
                </div>

                <div className="mt-8 flex items-center justify-center gap-2 text-gray-400 font-bold text-sm">
                    <AlertCircle className="w-4 h-4" />
                    This is a simulated payment gateway. No real money will be charged.
                </div>
            </motion.div>
        </div>
    );
};

export default Payment;
