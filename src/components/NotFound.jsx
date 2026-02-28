import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const NotFound = ({ onPageChange }) => {
    return (
        <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-dark">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop"
                    alt="Mountain Landscape"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/40 to-dark/80" />
            </div>

            {/* Content Slot */}
            <div className="relative z-10 text-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass text-sm font-semibold text-white mb-8">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
                        404 Page
                    </span>

                    <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                        Looks like the page took a<br />wrong turn.
                    </h1>

                    <div className="flex justify-center mt-12">
                        <button
                            onClick={() => onPageChange('home')}
                            className="bg-white text-dark px-10 py-5 rounded-2xl font-bold text-lg hover:bg-accent-primary transition-all active:scale-[0.98] shadow-2xl flex items-center gap-3"
                        >
                            <ArrowLeft size={20} />
                            Take Me Back to Home
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Giant Background Number */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                <span className="text-[30rem] md:text-[40rem] font-black text-white/[0.03] leading-none">
                    404
                </span>
            </div>
        </div>
    );
};

export default NotFound;
