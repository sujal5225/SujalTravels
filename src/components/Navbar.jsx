import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const Navbar = ({ currentPage, onPageChange, theme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'About', id: 'about' },
        { name: 'Packages', id: 'packages' },
        { name: 'Gallery', id: 'gallery' },
        { name: 'Contact', id: 'contact' },
    ];

    const isDark = theme === 'dark' && !isScrolled;

    return (
        <nav className={`fixed top-0 left-0 right-0 z-[9999] flex justify-center pt-6 px-6 transition-all duration-500 ${isScrolled ? 'pt-4' : 'pt-8'
            }`}>
            <div className={`w-full max-w-7xl flex justify-between items-center px-8 py-4 rounded-full transition-all duration-500 border glass ${isScrolled ? 'py-3 shadow-2xl' : ''}`}>
                {/* Logo */}
                <button
                    onClick={() => onPageChange('home')}
                    className={`text-2xl font-black tracking-tight font-outfit transition-colors duration-300 ${isScrolled || !isDark ? 'text-[#051121]' : 'text-white'
                        }`}
                >
                    Sujal <span className={`font-normal transition-colors ${isScrolled || !isDark ? 'text-[#051121]/40' : 'text-white/40'
                        }`}>Travels</span>
                </button>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-2">
                    {navLinks.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => onPageChange(item.id)}
                            className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${currentPage === item.id
                                ? isScrolled || !isDark
                                    ? 'bg-[#051121] text-white shadow-lg'
                                    : 'bg-white text-[#050505] shadow-lg'
                                : isScrolled || !isDark
                                    ? 'text-[#051121]/70 hover:text-[#051121]'
                                    : 'text-white/70 hover:text-white'
                                }`}
                        >
                            {item.name}
                        </button>
                    ))}
                </div>

                {/* Right Action */}
                <button
                    onClick={() => onPageChange('packages')}
                    className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-all group border shadow-lg ${isScrolled || !isDark
                        ? 'bg-[#051121] text-white border-black/10 hover:bg-[#A3FF00] hover:text-[#051121]'
                        : 'bg-white text-[#050505] border-white/20 hover:bg-[#A3FF00]'
                        }`}
                >
                    Book Now <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>

                {/* Mobile menu toggle */}
                <button
                    className={`md:hidden p-2 rounded-xl transition-colors ${isScrolled || !isDark ? 'text-[#051121] hover:bg-black/5' : 'text-white hover:bg-white/10'}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-24 left-6 right-6 bg-[#051121] backdrop-blur-2xl p-8 rounded-[32px] border border-white/10 md:hidden shadow-2xl"
                    >
                        <div className="flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <button
                                    key={link.id}
                                    onClick={() => {
                                        onPageChange(link.id);
                                        setIsOpen(false);
                                    }}
                                    className={`text-2xl font-bold text-left transition-colors ${currentPage === link.id ? 'text-[#A3FF00]' : 'text-white/60 hover:text-white'
                                        }`}
                                >
                                    {link.name}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
