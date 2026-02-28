import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

import sujalFounder from '../assets/sujal.jpeg';

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        travelers: '1',
        destination: '',
        notes: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const validateForm = () => {
        let newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Full Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone Number is required';
        } else if (!/^\d+$/.test(formData.phone.replace(/\+/g, '').replace(/\s/g, '').replace(/-/g, ''))) {
            newErrors.phone = 'Phone Number must contain numbers only';
        }
        if (!formData.date) newErrors.date = 'Travel Date is required';
        if (!formData.destination) newErrors.destination = 'Please select a destination';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            setIsSubmitted(true);
            setTimeout(() => {
                setIsSubmitted(false);
                setFormData({
                    name: '', email: '', phone: '', date: '', travelers: '1', destination: '', notes: ''
                });
            }, 6000);

            // Scroll to the success message
            const successElement = document.getElementById('success-alert');
            if (successElement) {
                successElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    };

    const destinations = [
        "Kashmir Paradise", "Bali Bliss Escape", "Swiss Alps Adventure",
        "Dubai City Lights", "Santorini Sunset", "Ladakh Explorer",
        "Goa Beach Bash", "Paris Art & Culture", "Maldives Luxury",
        "Thailand Island Hopping", "Singapore Family Fun", "Kyoto Heritage"
    ];

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="container mx-auto px-6">

                {/* --- HERO SECTION --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6 text-center lg:text-left"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 text-sm font-black text-gray-900 font-outfit uppercase tracking-widest italic">
                            CONTACT US
                        </span>
                        <h1 className="text-5xl md:text-8xl font-black text-gray-900 font-outfit leading-tight">
                            Plan Your Trip <br /> With Us
                        </h1>
                        <p className="text-xl text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                            Have questions or ready to explore? Our founder and team are here to help you craft your perfect journey.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col items-center lg:items-start order-first lg:order-last"
                    >
                        <div className="relative group max-w-[420px] w-full mb-8">
                            <div className="absolute inset-0 bg-[#afff00]/20 rounded-[40px] translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
                            <div className="rounded-[20px] overflow-hidden shadow-2xl border-8 border-white bg-white">
                                <img
                                    src={sujalFounder}
                                    alt="Sujal Bariya - Founder"
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </div>
                        <div className="text-center lg:text-left">
                            <h4 className="text-3xl font-black text-gray-900 font-outfit uppercase tracking-wider mb-1">Sujal Bariya</h4>
                            <p className="text-gray-400 font-bold italic text-lg uppercase tracking-widest">Founder, Sujal Travels</p>
                        </div>
                    </motion.div>
                </div>

                <div className="h-px bg-gray-50 w-full mb-24" />

                {/* --- CONTACT SECTION --- */}
                <AnimatePresence>
                    {isSubmitted && (
                        <motion.div
                            id="success-alert"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mb-12 bg-green-50 border border-green-200 p-10 rounded-[40px] flex items-center gap-8 text-green-800 shadow-2xl shadow-green-900/5"
                        >
                            <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                                <CheckCircle2 className="text-white" size={32} />
                            </div>
                            <div>
                                <h4 className="font-black text-3xl font-outfit mb-1 uppercase tracking-wider">Message Sent Successfully!</h4>
                                <p className="text-xl font-medium opacity-80">Thank you for contacting Sujal Travels! Our team will get back to you shortly.</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left Side: Map */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-12"
                    >
                        <div className="w-full h-[550px] rounded-[48px] overflow-hidden border-8 border-white shadow-2xl ring-1 ring-gray-100">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14763.51862973145!2d73.167823!3d22.311394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc89037c767e7%3A0xc3910385cf76c8cb!2sAlkapuri%2C%20Vadodara%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin"
                                width="100%" height="100%"
                                style={{ border: 0 }}
                                allowFullScreen="" loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Office Location"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-8 rounded-[40px] border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl transition-all duration-300 group">
                                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#afff00] mb-6 group-hover:scale-110 transition-transform">
                                    <MapPin size={24} />
                                </div>
                                <h3 className="font-black text-xl text-gray-900 mb-3 font-outfit uppercase tracking-widest italic">Our Office</h3>
                                <p className="text-gray-500 font-bold leading-relaxed">Alkapuri, Vadodara,<br />Gujarat, India – 390007</p>
                            </div>
                            <div className="p-8 rounded-[40px] border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl transition-all duration-300 group">
                                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#afff00] mb-6 group-hover:scale-110 transition-transform">
                                    <Phone size={24} />
                                </div>
                                <h3 className="font-black text-xl text-gray-900 mb-3 font-outfit uppercase tracking-widest italic">Call Us</h3>
                                <p className="text-gray-500 font-bold leading-relaxed">+91 98765 43210<br />+91 91234 56789</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-900 ml-2 uppercase tracking-widest italic">Full Name *</label>
                                    <input
                                        type="text"
                                        placeholder="Enter your name"
                                        className={`w-full bg-white border-2 rounded-3xl px-8 py-5 text-black font-bold focus:border-[#afff00] outline-none transition-all ${errors.name ? 'border-red-500' : 'border-gray-100'}`}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                    {errors.name && <p className="text-red-600 text-[10px] font-black uppercase tracking-widest ml-2 italic">{errors.name}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-900 ml-2 uppercase tracking-widest italic">Email Address *</label>
                                    <input
                                        type="email"
                                        placeholder="your@email.com"
                                        className={`w-full bg-white border-2 rounded-3xl px-8 py-5 text-black font-bold focus:border-[#afff00] outline-none transition-all ${errors.email ? 'border-red-500' : 'border-gray-100'}`}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                    {errors.email && <p className="text-red-600 text-[10px] font-black uppercase tracking-widest ml-2 italic">{errors.email}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-900 ml-2 uppercase tracking-widest italic">Phone Number *</label>
                                    <input
                                        type="text"
                                        placeholder="+91 XXXXX XXXXX"
                                        className={`w-full bg-white border-2 rounded-3xl px-8 py-5 text-black font-bold focus:border-[#afff00] outline-none transition-all ${errors.phone ? 'border-red-500' : 'border-gray-100'}`}
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                    {errors.phone && <p className="text-red-600 text-[10px] font-black uppercase tracking-widest ml-2 italic">{errors.phone}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-900 ml-2 uppercase tracking-widest italic">Travel Date *</label>
                                    <input
                                        type="date"
                                        className={`w-full bg-white border-2 rounded-3xl px-8 py-5 text-black font-bold focus:border-[#afff00] outline-none transition-all ${errors.date ? 'border-red-500' : 'border-gray-100'}`}
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    />
                                    {errors.date && <p className="text-red-600 text-[10px] font-black uppercase tracking-widest ml-2 italic">{errors.date}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-900 ml-2 uppercase tracking-widest italic">Destination *</label>
                                    <select
                                        className={`w-full bg-white border-2 rounded-3xl px-8 py-5 text-black font-bold focus:border-[#afff00] outline-none transition-all appearance-none ${errors.destination ? 'border-red-500' : 'border-gray-100'}`}
                                        value={formData.destination}
                                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                    >
                                        <option value="">Select Destination</option>
                                        {destinations.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                    {errors.destination && <p className="text-red-600 text-[10px] font-black uppercase tracking-widest ml-2 italic">{errors.destination}</p>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-900 ml-2 uppercase tracking-widest italic">Travelers</label>
                                    <input
                                        type="number"
                                        min="1"
                                        className="w-full bg-white border-2 border-gray-100 rounded-3xl px-8 py-5 text-black font-bold focus:border-[#afff00] outline-none transition-all"
                                        value={formData.travelers}
                                        onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black text-gray-900 ml-2 uppercase tracking-widest italic">Special Notes</label>
                                <textarea
                                    rows="4"
                                    placeholder="Any special requirements..."
                                    className="w-full bg-white border-2 border-gray-100 rounded-[32px] px-8 py-5 text-black font-bold focus:border-[#afff00] outline-none transition-all resize-none"
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gray-900 text-white rounded-[32px] py-7 font-black text-3xl hover:bg-[#afff00] hover:text-gray-900 transition-all flex items-center justify-center gap-6 active:scale-[0.98] shadow-2xl shadow-gray-200 uppercase tracking-widest"
                            >
                                Send Message <Send size={32} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
