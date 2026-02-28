import React from 'react';
import { Compass, Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = ({ onPageChange }) => {
    return (
        <footer className="bg-dark pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent-secondary/10 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Info */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-8">
                            <div className="w-10 h-10 bg-gradient-to-tr from-accent-primary to-accent-secondary rounded-lg flex items-center justify-center">
                                <Compass className="text-white" size={24} />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-white">
                                Sujal<span className="text-accent-primary">Travels</span>
                            </span>
                        </div>
                        <p className="text-white/40 mb-8 leading-relaxed font-medium">
                            Revolutionizing the way you explore the world with next-gen technology and unparalleled luxury services.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:bg-accent-primary hover:text-dark transition-all duration-300">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-8">Quick Links</h4>
                        <ul className="flex flex-col gap-4 text-white/40 font-medium">
                            <li><button onClick={() => onPageChange('home')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">Home</button></li>
                            <li><button onClick={() => onPageChange('about')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">About Us</button></li>
                            <li><button onClick={() => onPageChange('packages')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">Packages</button></li>
                            <li><button onClick={() => onPageChange('gallery')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">Gallery</button></li>
                            <li><button onClick={() => onPageChange('contact')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">Contact</button></li>
                        </ul>
                    </div>

                    {/* Destinstions */}
                    <div>
                        <h4 className="text-lg font-bold mb-8">Top Destinations</h4>
                        <ul className="flex flex-col gap-4 text-white/40 font-medium">
                            <li><button onClick={() => onPageChange('packages')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">Tokyo, Japan</button></li>
                            <li><button onClick={() => onPageChange('packages')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">Bali, Indonesia</button></li>
                            <li><button onClick={() => onPageChange('packages')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">Mykonos, Greece</button></li>
                            <li><button onClick={() => onPageChange('packages')} className="hover:text-accent-primary transition-colors text-left uppercase text-xs tracking-widest font-black">Dubai, UAE</button></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-8">Newsletter</h4>
                        <p className="text-white/40 mb-6 font-medium">Subscribe to receive the latest futuristic travel deals.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent-primary flex-grow"
                            />
                            <button className="bg-white text-dark px-4 py-3 rounded-xl font-bold text-sm shadow-xl hover:bg-accent-primary transition-colors">
                                Join
                            </button>
                        </div>
                        <div className="mt-8 flex flex-col gap-4">
                            <div className="flex items-center gap-3 text-white/40">
                                <Phone size={18} className="text-accent-primary" />
                                <span className="text-sm font-medium">+1 (234) 567-890</span>
                            </div>
                            <div className="flex items-center gap-3 text-white/40">
                                <Mail size={18} className="text-accent-secondary" />
                                <span className="text-sm font-medium">hello@sujaltravels.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-white/20 text-sm font-medium">
                        © 2026 Sujal Travels & Tours. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-white/20 text-sm font-medium">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
