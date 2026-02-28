import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock, Star, MapPin, CheckCircle2,
    Hotel, Utensils, Plane, Users, Map, Car,
    Calendar, User, Mail, MessageSquare, Send, ArrowLeft
} from 'lucide-react';

const IconMap = {
    Hotel, Utensils, Plane, Users, Map, Car
};

const PackageDetailsPage = ({ pkg, onPageChange }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        guests: '2',
        date: '',
        notes: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    if (!pkg) return null;

    const validateForm = () => {
        let newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.date) newErrors.date = 'Travel date is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            setIsSubmitted(true);
            setTimeout(() => {
                setIsSubmitted(false);
                setFormData({ name: '', email: '', guests: '2', date: '', notes: '' });
            }, 5000);
        }
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="container mx-auto px-6">
                {/* Back Button */}
                <button
                    onClick={() => onPageChange('packages')}
                    className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 transition-colors group font-bold font-outfit"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Packages
                </button>

                {/* Hero Gallery */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 h-[300px] md:h-[500px]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-8 rounded-[40px] overflow-hidden shadow-xl"
                    >
                        <img src={pkg.gallery[0]} alt={pkg.title} className="w-full h-full object-cover" />
                    </motion.div>
                    <div className="hidden lg:flex lg:col-span-4 flex-col gap-6">
                        {pkg.gallery.slice(1, 3).map((img, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * (i + 1) }}
                                className="h-1/2 rounded-[32px] overflow-hidden shadow-lg"
                            >
                                <img src={img} alt={`${pkg.title} ${i + 2}`} className="w-full h-full object-cover" />
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Header Info */}
                <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-16">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="px-4 py-1 rounded-full bg-gray-100 text-xs font-black uppercase tracking-widest text-gray-500">
                                {pkg.category}
                            </span>
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                                ))}
                                <span className="text-gray-400 text-sm font-bold ml-2">(4.8/5)</span>
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 font-outfit leading-tight">
                            {pkg.title}
                        </h1>
                        <div className="flex items-center gap-6 text-gray-500 font-bold mb-8">
                            <div className="flex items-center gap-2">
                                <Clock size={20} className="text-[#afff00]" />
                                {pkg.duration}
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={20} className="text-[#afff00]" />
                                {pkg.category === 'Family Tours' ? 'Guided' : 'Private'}
                            </div>
                        </div>
                        <p className="text-xl text-gray-600 leading-relaxed italic border-l-4 border-[#afff00] pl-6 py-2">
                            {pkg.description}
                        </p>
                    </div>

                    <div className="w-full lg:w-auto bg-gray-50 p-10 rounded-[40px] border border-gray-100 flex flex-col items-center">
                        <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-2">Starting From</p>
                        <h2 className="text-5xl font-black text-gray-900 mb-8 font-outfit">₹{pkg.price}</h2>
                        <div className="flex flex-col gap-3 w-full sm:w-[250px]">
                            <button className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold shadow-lg shadow-gray-200 hover:bg-[#afff00] hover:text-gray-900 transition-all">
                                Book Now
                            </button>
                            <button className="w-full bg-white text-gray-900 border border-gray-200 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                                Enquire Now
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-16">
                        {/* Overview */}
                        <section>
                            <h3 className="text-3xl font-black text-gray-900 mb-8 font-outfit">Tour Overview</h3>
                            <p className="text-lg text-gray-600 leading-relaxed font-medium">
                                {pkg.overview}
                            </p>
                        </section>

                        {/* Plan Chart */}
                        <section>
                            <h3 className="text-3xl font-black text-gray-900 mb-8 font-outfit">Plan Chart</h3>
                            <div className="space-y-6">
                                {pkg.itinerary.map((item, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-black shrink-0 shadow-lg group-hover:bg-[#afff00] group-hover:text-gray-900 transition-colors">
                                                {item.day}
                                            </div>
                                            {i !== pkg.itinerary.length - 1 && <div className="w-0.5 grow bg-gray-100 my-2" />}
                                        </div>
                                        <div className="pb-8">
                                            <h4 className="text-xl font-bold text-gray-900 mb-3 font-outfit">{item.title}</h4>
                                            <p className="text-gray-500 leading-relaxed font-medium">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Amenities */}
                        <section>
                            <h3 className="text-3xl font-black text-gray-900 mb-8 font-outfit">Amenities</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                                {pkg.amenities.map((item, i) => {
                                    const IconNode = IconMap[item.icon] || Map;
                                    return (
                                        <div key={i} className="flex items-center gap-4 p-6 rounded-3xl bg-gray-50 border border-transparent hover:border-[#afff00]/30 transition-all group">
                                            <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-gray-900 group-hover:text-[#afff00] transition-colors">
                                                <IconNode size={24} />
                                            </div>
                                            <span className="font-bold text-gray-700">{item.label}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Reviews */}
                        <section>
                            <h3 className="text-3xl font-black text-gray-900 mb-8 font-outfit">Customer Reviews</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {pkg.reviews.map((rev, i) => (
                                    <div key={i} className="bg-gray-900 p-8 rounded-[32px] shadow-2xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16" />
                                        <div className="flex items-center gap-1 mb-4">
                                            {[...Array(5)].map((_, star) => (
                                                <Star key={star} size={14} className={star < rev.rating ? "text-[#afff00] fill-[#afff00]" : "text-white/20"} />
                                            ))}
                                        </div>
                                        <p className="text-white/80 italic mb-6 leading-relaxed">"{rev.text}"</p>
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-white">
                                                {rev.name[0]}
                                            </div>
                                            <span className="text-white font-bold">{rev.name}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar Booking Form */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-32">
                            <AnimatePresence>
                                {isSubmitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-green-50 border border-green-200 p-8 rounded-[40px] text-center space-y-4 shadow-xl"
                                    >
                                        <CheckCircle2 className="mx-auto text-green-500" size={48} />
                                        <h4 className="text-2xl font-black text-green-900 font-outfit">Booking Sent!</h4>
                                        <p className="text-green-700 font-medium leading-relaxed">
                                            Thank you for choosing Sujal Travels. We'll contact you within 24 hours to confirm.
                                        </p>
                                    </motion.div>
                                ) : (
                                    <div className="bg-white border-2 border-gray-100 p-8 rounded-[40px] shadow-2xl relative">
                                        <h3 className="text-2xl font-black text-gray-900 mb-8 font-outfit">Book This Package</h3>
                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            <div className="space-y-1">
                                                <div className="relative">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                    <input
                                                        type="text"
                                                        placeholder="Full Name"
                                                        className={`w-full bg-gray-50 border-2 ${errors.name ? 'border-red-500' : 'border-gray-50'} rounded-2xl pl-12 pr-6 py-4 focus:border-gray-900 focus:bg-white transition-all outline-none font-medium`}
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="relative">
                                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                    <input
                                                        type="email"
                                                        placeholder="Email Address"
                                                        className={`w-full bg-gray-50 border-2 ${errors.email ? 'border-red-500' : 'border-gray-50'} rounded-2xl pl-12 pr-6 py-4 focus:border-gray-900 focus:bg-white transition-all outline-none font-medium`}
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <div className="relative">
                                                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                        <select
                                                            className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl pl-12 pr-4 py-4 focus:border-gray-900 focus:bg-white transition-all outline-none font-bold appearance-none"
                                                            value={formData.guests}
                                                            onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                                                        >
                                                            {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Guests</option>)}
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <div className="relative">
                                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                        <input
                                                            type="date"
                                                            className={`w-full bg-gray-50 border-2 ${errors.date ? 'border-red-500' : 'border-gray-50'} rounded-2xl pl-12 pr-4 py-4 focus:border-gray-900 focus:bg-white transition-all outline-none font-bold`}
                                                            value={formData.date}
                                                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="relative">
                                                <MessageSquare className="absolute left-4 top-4 text-gray-400" size={18} />
                                                <textarea
                                                    placeholder="Message / Special Requirements"
                                                    rows="3"
                                                    className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl pl-12 pr-6 py-4 focus:border-gray-900 focus:bg-white transition-all outline-none font-medium resize-none"
                                                    value={formData.notes}
                                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-xl hover:bg-[#afff00] hover:text-gray-900 transition-all flex items-center justify-center gap-3 active:scale-[0.98] shadow-xl shadow-gray-200"
                                            >
                                                Book This Package <Send size={20} />
                                            </button>
                                            <p className="text-center text-gray-400 text-xs font-medium">No payment needed now</p>
                                        </form>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PackageDetailsPage;
