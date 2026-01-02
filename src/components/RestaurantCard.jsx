import { useNavigate } from 'react-router-dom';
import { Star, Clock, Tag, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const RestaurantCard = ({ restaurant }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-secondary/5 border border-gray-100 group flex flex-col h-full"
        >
            <div className="relative h-56 overflow-hidden">
                <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-secondary/10 group-hover:opacity-0 transition-opacity"></div>

                {/* Workable Offer Tag */}
                <div className="absolute top-5 left-5 bg-primary text-white p-2.5 rounded-2xl flex items-center gap-2 text-[11px] font-black shadow-2xl shadow-primary/40 backdrop-blur-md border border-white/20 italic">
                    <Tag className="w-3.5 h-3.5" />
                    {restaurant.offer}
                </div>

                <div className="absolute bottom-5 right-5 bg-white/90 backdrop-blur-md text-secondary px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-xs font-black shadow-lg">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    {restaurant.deliveryTime}
                </div>
            </div>

            <div className="p-7 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-black text-secondary group-hover:text-primary transition-colors leading-tight tracking-tight">
                        {restaurant.name}
                    </h3>
                    <div className="flex items-center gap-1.5 bg-green-50 text-green-600 px-2.5 py-1 rounded-xl text-xs font-black border border-green-100/50">
                        <Star className="w-3.5 h-3.5 fill-green-600" />
                        {restaurant.rating}
                    </div>
                </div>

                <p className="text-gray-400 font-bold mb-6 text-sm italic">{restaurant.cuisine}</p>

                <div className="mt-auto pt-5 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-300 font-black uppercase tracking-widest leading-none mb-1">Price for two</span>
                        <span className="text-lg font-black text-secondary">₹450</span>
                    </div>
                    <button
                        onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                        className="bg-secondary text-white p-3.5 rounded-2xl hover:bg-primary transition-all shadow-xl shadow-secondary/10 group/btn"
                    >
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default RestaurantCard;
