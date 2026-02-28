import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, ArrowRight, Clock } from 'lucide-react';

const packages = [
    {
        image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?q=80&w=800&auto=format&fit=crop",
        location: "Tokyo, Japan",
        title: "Neon Nights & Cyberpunk Culture",
        price: "$2,400",
        rating: "4.9",
        duration: "7 Days"
    },
    {
        image: "https://images.unsplash.com/photo-1549643276-fdf2fab574f5?q=80&w=800&auto=format&fit=crop",
        location: "Bali, Indonesia",
        title: "Zen Oasis & Neural Retreat",
        price: "$1,800",
        rating: "5.0",
        duration: "10 Days"
    },
    {
        image: "https://images.unsplash.com/photo-1506929662033-75393ca9959b?q=80&w=800&auto=format&fit=crop",
        location: "Mykonos, Greece",
        title: "Aegean Dream & Solar Luxury",
        price: "$3,200",
        rating: "4.8",
        duration: "5 Days"
    }
];

const PackageCards = () => {
    return (
        <section id="packages" className="py-32 bg-dark/50 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-black mb-6"
                        >
                            Curated <span className="text-accent-secondary">Journeys</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-white/40 text-lg"
                        >
                            Discover hand-picked destinations that offer the perfect blend of luxury, adventure, and futuristic living.
                        </motion.p>
                    </div>
                    <motion.button
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-2 text-accent-primary font-bold text-lg"
                    >
                        Explore All Destinations
                        <ArrowRight size={24} />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            className="relative group cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[4/5] overflow-hidden rounded-[40px] border border-white/10">
                                <img
                                    src={pkg.image}
                                    alt={pkg.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-80" />

                                {/* Overlay Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500 group-hover:-translate-y-4">
                                    <div className="flex items-center gap-2 text-accent-primary mb-3">
                                        <MapPin size={16} />
                                        <span className="text-xs font-bold uppercase tracking-widest">{pkg.location}</span>
                                    </div>
                                    <h3 className="text-2xl font-black mb-4 leading-tight">{pkg.title}</h3>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                                                <Clock size={14} className="text-white/60" />
                                                <span className="text-xs font-bold">{pkg.duration}</span>
                                            </div>
                                            <div className="flex items-center gap-1 bg-accent-vibrant/10 backdrop-blur-md px-3 py-1 rounded-full border border-accent-vibrant/20">
                                                <Star size={14} fill="#afff00" className="text-accent-vibrant" />
                                                <span className="text-xs font-bold text-accent-vibrant">{pkg.rating}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Price Tag (Floating) */}
                                <div className="absolute top-6 right-6">
                                    <div className="bg-white text-dark px-4 py-2 rounded-2xl font-black text-sm shadow-xl">
                                        {pkg.price}
                                    </div>
                                </div>

                                {/* Hover Reveal Button */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="w-20 h-20 bg-accent-primary text-dark rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(0,242,255,0.4)]"
                                    >
                                        <ArrowRight size={32} />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PackageCards;
