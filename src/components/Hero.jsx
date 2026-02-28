import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const destinations = [
    {
        name: "Thailand Tour",
        location: "Phi Phi Islands, Thailand",
        price: "₹18,999 / night",
        image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Bali Tour",
        location: "Ubud, Bali, Indonesia",
        price: "₹24,500 / night",
        image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Japan Tour",
        location: "Kyoto, Japan",
        price: "₹32,999 / night",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "America Tour",
        location: "Grand Canyon, USA",
        price: "₹45,000 / night",
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80"
    }
];

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-start text-center px-6 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/hero-bg.png"
                    alt="Tripvana Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl pt-32 md:pt-40">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-8xl font-bold text-white mb-10 tracking-tight font-outfit leading-[0.9]"
                >
                    Your Next Adventure <br /> Starts Here
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex items-center justify-center gap-0"
                >
                    <button className="bg-white text-dark px-12 py-5 rounded-l-full font-bold text-xl hover:bg-white/90 transition-all">
                       <a href="/packages">Book Your Tour</a> 
                    </button>
                    <button className="bg-accent-secondary text-dark w-16 h-16 rounded-full flex items-center justify-center -ml-4 z-10 hover:scale-110 transition-all">
                        <ArrowUpRight size={32} />
                    </button>
                </motion.div>
            </div>

            {/* Bottom Floating Elements Section */}
            <div className="absolute bottom-2 left-0 right-0 px-12 flex flex-col lg:flex-row justify-between items-center lg:items-end z-20 gap-8">
                {/* Govaisor Card */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[32px] w-full max-w-80 text-left"
                >
                    <div className="flex items-baseline gap-2 mb-2">
                        <h3 className="text-3xl font-bold text-white">Govaisor</h3>
                        <span className="text-xl text-white/50">|</span>
                        <span className="text-2xl font-bold text-white font-outfit">5.0</span>
                    </div>
                    <div className="flex gap-1 mb-6">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <Star key={i} size={20} fill="#afff00" className="text-accent-secondary" />
                        ))}
                    </div>
                    <div className="text-white/60 text-lg">
                        Based on 165 reviews
                    </div>
                </motion.div>

                {/* Destination Slider Container */}
                <div className="relative w-full lg:max-w-4xl overflow-hidden pt-10">
                    <motion.div
                        animate={{
                            x: [0, -976], // Adjusted for 4 cards: (220px + 24px gap) * 4 = 976px
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="flex gap-6 w-max"
                    >
                        {/* Render destinations twice for infinite loop effect */}
                        {[...destinations, ...destinations, ...destinations].map((dest, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-[32px] overflow-hidden w-[220px] shadow-2xl flex-shrink-0"
                            >
                                <div className="relative h-32 bg-gray-200">
                                    <img
                                        src={dest.image}
                                        alt={dest.name}
                                        className="w-full h-full object-cover"
                                        onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
                                        onError={(e) => {
                                            e.currentTarget.src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80";
                                        }}
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-dark">
                                        From {dest.price}
                                    </div>
                                </div>
                                <div className="p-5 text-left flex justify-between items-center">
                                    <div>
                                        <h4 className="text-base font-bold text-dark leading-tight">{dest.name}</h4>
                                        <p className="text-dark/60 text-[12px] font-medium">{dest.location}</p>
                                    </div>
                                    <div className="w-8 h-8 border border-dark/10 rounded-full flex items-center justify-center text-dark">
                                        <ArrowUpRight size={16} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
