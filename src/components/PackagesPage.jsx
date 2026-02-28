import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Tag, ArrowUpRight, Star, Plus } from 'lucide-react';
import { packagesData } from '../data/packages';

const CategoryButton = ({ name, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 font-outfit ${isActive
            ? 'bg-[#051121] text-white shadow-xl shadow-[#051121]/20 scale-105'
            : 'bg-gray-100 text-[#051121]/60 hover:bg-gray-200 hover:text-[#051121]'
            }`}
    >
        {name}
    </button>
);

const PackageCard = ({ pkg, onPageChange }) => (
    <motion.div
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.4 }}
        className="group bg-white rounded-[40px] shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 hover:-translate-y-2 border border-black/5 flex flex-col h-full overflow-hidden"
    >
        <div className="relative h-64 overflow-hidden shrink-0">
            <img
                src={pkg.image}
                alt={pkg.title}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderTopLeftRadius: 'inherit',
                    borderTopRightRadius: 'inherit',
                    display: 'block'
                }}
                className="transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 z-10">
                <Clock size={16} className="text-[#051121]" />
                <span className="text-sm font-bold text-[#051121]">{pkg.duration}</span>
            </div>
        </div>

        <div className="p-8 pb-8 flex flex-col flex-grow">
            <div className="mb-4">
                <h3 className="text-2xl font-bold text-[#051121] mb-2 font-outfit line-clamp-1">{pkg.title}</h3>
                <p className="text-[#051121]/60 text-sm font-outfit line-clamp-2 h-10">{pkg.description}</p>
            </div>

            <div className="mt-auto">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <p className="text-[#051121]/40 text-xs font-bold uppercase tracking-widest mb-1">Starting from</p>
                        <p className="text-3xl font-black text-[#051121] font-outfit">₹{pkg.price}</p>
                    </div>
                </div>

                <button
                    onClick={() => onPageChange(`booking/${pkg.slug}`)}
                    className="w-full bg-[#051121]/5 text-[#051121] py-4 rounded-[24px] font-bold text-lg group-hover:bg-[#051121] group-hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                >
                    Book Package <ArrowUpRight size={20} />
                </button>
            </div>
        </div>
    </motion.div>
);

const PackagesPage = ({ onPageChange }) => {
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Honeymoon', 'Family Tours', 'Seasonal Tours', 'Adventure'];

    const filteredPackages = activeCategory === 'All'
        ? packagesData
        : packagesData.filter(pkg => pkg.category === activeCategory);

    return (
        <div className="pt-32 pb-24 min-h-screen bg-[#FDFDFD]">
            <div className="container mx-auto px-6">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-center mb-6"
                    >
                        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#051121]/10 bg-white text-sm font-semibold text-[#051121] font-outfit shadow-sm">
                            <Star size={14} className="text-[#FF9F1C]" fill="#FF9F1C" />
                            Packages
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-[#051121] mb-8 font-outfit max-w-4xl mx-auto leading-tight"
                    >
                        Discover travel packages to suit <br className="hidden md:block" /> every type of explorer
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-[#051121]/60 text-lg md:text-xl font-outfit mb-12"
                    >
                        From solo wanderers to families, we have the perfect itinerary for you.
                    </motion.p>

                    {/* Filters */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap justify-center gap-4 border border-[#051121]/5 p-2 rounded-full w-fit mx-auto bg-white shadow-sm"
                    >
                        {categories.map((cat) => (
                            <CategoryButton
                                key={cat}
                                name={cat}
                                isActive={activeCategory === cat}
                                onClick={() => setActiveCategory(cat)}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode='popLayout'>
                        {filteredPackages.map((pkg) => (
                            <PackageCard key={pkg.id} pkg={pkg} onPageChange={onPageChange} />
                        ))}
                    </AnimatePresence>
                </div>

                {/* No items fallback */}
                {filteredPackages.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-xl text-[#051121]/40 font-outfit">No packages found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PackagesPage;
