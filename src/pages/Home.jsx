import { useState, useEffect } from 'react';
import { Search, Filter, Tag, ArrowRight, Loader2, Ticket, Zap } from 'lucide-react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import RestaurantCard from '../components/RestaurantCard';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');
    const [restaurants, setRestaurants] = useState([]);
    const [offers, setOffers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Fetch Restaurants
                const resSnapshot = await getDocs(collection(db, "restaurants"));
                const resData = resSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setRestaurants(resData);

                // Fetch Offers
                const offerSnapshot = await getDocs(collection(db, "offers"));
                const offerData = offerSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setOffers(offerData);
            } catch (error) {
                console.error("Error fetching data:", error);
                toast.error("Failed to load restaurants. Please seed the database.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredRestaurants = restaurants.filter(res => {
        const matchesSearch = res.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            res.cuisine.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'All' || res.cuisine.toLowerCase().includes(filter.toLowerCase());
        return matchesSearch && matchesFilter;
    });

    const categories = ['All', 'Burgers', 'Pizza', 'Sushi', 'Mexican', 'Italian', 'Healthy'];

    const handleCopyCode = (code) => {
        navigator.clipboard.writeText(code);
        toast.success(`Coupon code ${code} copied!`, {
            icon: '📋',
            style: { borderRadius: '15px', background: '#333', color: '#fff' }
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 text-secondary">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                    <p className="font-black text-xl tracking-tighter italic">Setting the table...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-20 bg-gray-50/50">
            {/* Hero Section */}
            <section className="relative h-[550px] flex items-center justify-center text-center px-4 mb-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600"
                        className="w-full h-full object-cover brightness-[0.3]"
                        alt="Hero Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-gray-50/50"></div>
                </div>

                <div className="relative z-10 max-w-5xl px-4">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-2xl text-white font-bold text-sm mb-8 border border-white/20 shadow-2xl"
                    >
                        <Zap className="w-4 h-4 text-primary fill-primary" />
                        OVER 5,000+ RESTAURANTS DELIVERING NOW
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-6xl md:text-8xl font-black text-white mb-8 leading-[0.9] tracking-tighter"
                    >
                        Craving? <br />
                        <span className="text-primary italic">We've got you.</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col md:flex-row bg-white p-2.5 rounded-[2.5rem] shadow-2xl items-center gap-2 max-w-3xl mx-auto border border-gray-100"
                    >
                        <div className="flex-1 flex items-center gap-3 px-4 w-full">
                            <Search className="w-6 h-6 text-gray-300" />
                            <input
                                type="text"
                                placeholder="Search for sushi, burgers, Italian..."
                                className="w-full border-none focus:ring-0 text-secondary font-bold text-lg outline-none py-4"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="btn-primary w-full md:w-auto px-12 py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-primary/30">
                            Find Food
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Workable Offers Slider */}
            {offers.length > 0 && (
                <div className="max-w-7xl mx-auto px-4 md:px-12 mb-20 relative">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-3xl font-black text-secondary flex items-center gap-3">
                                <span className="p-2 bg-primary/10 rounded-xl"><Ticket className="w-6 h-6 text-primary" /></span>
                                Exclusive Vouchers
                            </h2>
                            <p className="text-gray-400 font-bold mt-1">Click cards to copy coupon codes</p>
                        </div>
                        <button className="text-primary font-black flex items-center gap-2 hover:translate-x-1 transition-transform group">
                            VIEW ALL <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar scroll-smooth">
                        {offers.map((offer, i) => (
                            <motion.div
                                key={offer.id}
                                whileHover={{ scale: 1.03, y: -5 }}
                                onClick={() => handleCopyCode(offer.code)}
                                className="min-w-[320px] md:min-w-[380px] h-52 rounded-[2.5rem] bg-secondary p-8 text-white relative overflow-hidden group cursor-pointer shadow-2xl shadow-secondary/20"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-transparent group-hover:opacity-80 transition-opacity"></div>

                                <div className="relative z-10 h-full flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10">
                                                Active Offer
                                            </span>
                                            <Tag className="w-5 h-5 text-primary-hover" />
                                        </div>
                                        <h3 className="text-3xl font-black leading-tight drop-shadow-md">{offer.description}</h3>
                                    </div>

                                    <div className="flex items-center justify-between bg-white/10 backdrop-blur-xl p-3 rounded-2xl border border-white/10">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold opacity-60">COUPON CODE</span>
                                            <span className="text-xl font-black tracking-widest text-primary-hover">{offer.code}</span>
                                        </div>
                                        <div className="bg-primary text-white p-2 rounded-xl">
                                            <ArrowRight className="w-5 h-5" />
                                        </div>
                                    </div>
                                </div>

                                {/* Decor */}
                                <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {/* Workable Categories */}
            <div className="max-w-7xl mx-auto px-4 md:px-12 mb-12">
                <div className="flex items-center gap-4 overflow-x-auto pb-6 no-scrollbar">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`whitespace-nowrap px-10 py-4 rounded-[1.5rem] font-black tracking-tight transition-all text-sm border-2 ${filter === cat
                                    ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/30 -translate-y-1'
                                    : 'bg-white text-gray-400 border-gray-100 hover:border-primary/20 hover:text-secondary shadow-sm'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Restaurant List */}
            <div className="max-w-7xl mx-auto px-4 md:px-12">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <h2 className="text-4xl font-black text-secondary tracking-tighter">Restaurants For You</h2>
                        <p className="text-gray-400 font-bold mt-1 italic">Showing {filteredRestaurants.length} delicious options</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-gray-100 text-[11px] font-black text-gray-400">
                        <Filter className="w-3.5 h-3.5" /> SORT BY: <span className="text-secondary">POPULARITY</span>
                    </div>
                </div>

                <AnimatePresence mode="popLayout">
                    {filteredRestaurants.length > 0 ? (
                        <motion.div
                            layout
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
                        >
                            {filteredRestaurants.map((res, index) => (
                                <motion.div
                                    key={res.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <RestaurantCard restaurant={res} />
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-32 bg-white rounded-[4rem] border border-gray-100 shadow-inner"
                        >
                            <div className="bg-gray-50 v-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Search className="w-12 h-12 text-gray-300" />
                            </div>
                            <h3 className="text-3xl font-black text-secondary mb-2">No matches found</h3>
                            <p className="text-gray-400 font-bold max-w-xs mx-auto">We couldn't find any restaurants matching your search or filter.</p>
                            <button
                                onClick={() => { setSearchTerm(''); setFilter('All'); }}
                                className="mt-8 text-primary font-black border-b-2 border-primary hover:pb-1 transition-all"
                            >
                                Clear all filters
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Home;
