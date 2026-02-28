import React from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowUpRight, Clock } from 'lucide-react';
import { packagesData } from '../data/packages';

const Packages = ({ onPageChange }) => {
    const displayPackages = packagesData.slice(0, 3);

    return (
        <section className="py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-24">
                    <div className="flex justify-center mb-6">
                        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-gray-100 bg-gray-50/50 text-sm font-semibold text-gray-900">
                            <Plus size={14} className="text-gray-400" />
                            Travel Packages
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-[64px] font-bold text-gray-900 leading-tight max-w-5xl mx-auto font-outfit">
                        Curated tour packages designed for every kind of traveler — from beach lovers to mountain explorers.
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {displayPackages.map((pkg, index) => (
                        <motion.div
                            key={pkg.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="bg-white rounded-[48px] overflow-hidden group border border-transparent hover:border-gray-100 transition-all duration-500 shadow-sm hover:shadow-xl flex flex-col h-full"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[1.5/1] overflow-hidden shrink-0">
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
                                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20 shadow-lg z-10">
                                    <Clock size={16} className="text-[#051121]" />
                                    <span className="text-sm font-bold text-[#051121]">{pkg.duration.split('/')[0]}</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 pt-6 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-3xl font-bold text-gray-900 font-outfit line-clamp-1">
                                        {pkg.title}
                                    </h3>
                                </div>
                                <p className="text-gray-500 mb-8 leading-relaxed line-clamp-2">
                                    {pkg.description}
                                </p>

                                <div className="mt-auto pt-4">
                                    <div className="flex justify-between items-center mb-6">
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 italic">Price Starting</p>
                                            <p className="text-3xl font-black text-gray-900 font-outfit">₹{pkg.price}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => onPageChange(`booking/${pkg.slug}`)}
                                        className="w-full py-4 rounded-[24px] border border-gray-100 text-gray-900 font-bold hover:bg-gray-900 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-sm hover:shadow-lg active:scale-95"
                                    >
                                        Book Package <ArrowUpRight size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Packages;
