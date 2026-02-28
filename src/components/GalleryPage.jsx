import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';

const GalleryPage = ({ onPageChange }) => {
    const images = [
        { id: 1, src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800", title: "Santorini Horizon", category: "Scenic" },
        { id: 2, src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800", title: "Bali Rice Terraces", category: "Scenic" },
        { id: 3, src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800", title: "Friends in Mykonos", category: "People" },
        { id: 4, src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800", title: "Dubai Luxury Skyline", category: "Scenic" },
        { id: 5, src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800", title: "Swiss Alps Trek", category: "People" },
        { id: 6, src: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80", title: "Ubud Mornings", category: "Scenic" },
        { id: 7, src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80", title: "Parisian Evenings", category: "Scenic" },
        { id: 8, src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80", title: "Kyoto Heritage", category: "Scenic" },
        { id: 9, src: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80", title: "Thailand Explorers", category: "People" },
        { id: 10, src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800", title: "Maldives Crystal Water", category: "Scenic" },
        { id: 11, src: "https://images.unsplash.com/photo-1581791534721-e599df4417f7?auto=format&fit=crop&q=80&w=800", title: "Ladakh Heights", category: "Scenic" },
        { id: 12, src: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=800", title: "Couple at Goa Beach", category: "People" },
    ];

    return (
        <div className="pt-32 pb-24 min-h-screen bg-[#FDFDFD]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-center mb-6"
                    >
                        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass text-sm font-semibold text-dark">
                            <ImageIcon size={14} className="text-accent-secondary" />
                            Our Gallery
                        </span>
                    </motion.div>
                    <h1 className="text-4xl md:text-6xl font-bold text-dark mb-8">Adventure in Every Frame</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {images.map((img, index) => (
                        <motion.div
                            key={img.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[400px] rounded-[32px] overflow-hidden shadow-2xl"
                        >
                            <img src={img.src} alt={img.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2">{img.category}</span>
                                <h3 className="text-2xl font-bold text-white mb-4">{img.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GalleryPage;
