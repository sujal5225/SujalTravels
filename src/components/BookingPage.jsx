import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Coffee,
    Wifi,
    Car,
    Shield,
    User,
    ArrowLeft,
    Clock,
    Star,
    CheckCircle2
} from 'lucide-react';

const ImageSlider = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const sliderImages = images && images.length >= 3
        ? images.slice(0, 3)
        : [...(images || []), ...(new Array(3).fill("https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200"))].slice(0, 3);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [sliderImages.length]);

    return (
        <div className="relative w-full h-[500px] md:h-[600px] rounded-[48px] overflow-hidden group shadow-2xl">
            <AnimatePresence mode='wait'>
                <motion.img
                    key={currentIndex}
                    src={sliderImages[currentIndex]}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </AnimatePresence>

            {/* Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
                {sliderImages.map((_, idx) => (
                    <div
                        key={idx}
                        className={`h-2 rounded-full transition-all duration-500 ${currentIndex === idx ? "w-8 bg-white" : "w-2 bg-white/40"
                            }`}
                    />
                ))}
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
        </div>
    );
};

const BookingPage = ({ pkg, onPageChange }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        travelers: '1',
        notes: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Form Validation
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
                    name: '', email: '', phone: '', date: '', travelers: '1', notes: ''
                });
            }, 5000);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    if (!pkg) return null;

    const amenities = pkg.amenities || [
        { icon: <Coffee size={20} />, label: "Daily Breakfast" },
        { icon: <Wifi size={20} />, label: "Free Wi-Fi" },
        { icon: <Car size={20} />, label: "Airport Transfers" },
        { icon: <Shield size={20} />, label: "Tour Insurance" },
        { icon: <User size={20} />, label: "Local Guide" }
    ];

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white font-outfit">
            <div className="container mx-auto px-6">
                {/* Section 1: Hero Slider + Price Card */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
                    <div className="lg:col-span-8 space-y-12">
                        <div className="space-y-6">
                            <button
                                onClick={() => onPageChange('packages')}
                                className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors font-bold group"
                            >
                                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                                Back to Packages
                            </button>

                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-5xl md:text-7xl font-black text-gray-900 leading-tight"
                            >
                                {pkg.title}
                            </motion.h1>

                            <div className="flex flex-wrap items-center gap-6">
                                <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100">
                                    <Clock size={18} className="text-gray-400" />
                                    <span className="font-bold text-gray-700">{pkg.duration}</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 rounded-full border border-yellow-100">
                                    <Star size={18} className="text-yellow-600 fill-yellow-600" />
                                    <span className="font-bold text-yellow-700">4.8 (320+ reviews)</span>
                                </div>
                            </div>

                            <p className="text-xl text-gray-500 leading-relaxed max-w-2xl font-medium mb-8">
                                {pkg.description || "Discover the magic of this incredible destination with our carefully curated tour package. Experience comfort, luxury, and adventure all in one journey."}
                            </p>
                        </div>

                        {/* Automatic 3-Image Slider */}
                        <ImageSlider images={pkg.gallery} />
                    </div>

                    <div className="lg:col-span-4 lg:sticky lg:top-36">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-[40px] p-8 shadow-2xl shadow-gray-200 border border-gray-50"
                        >
                            <div className="mb-8">
                                <span className="text-gray-400 font-bold uppercase tracking-widest text-sm">Starting From</span>
                                <h3 className="text-4xl font-black text-gray-900">₹{pkg.price}</h3>
                            </div>

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 ml-1 uppercase tracking-widest italic">Preferred Date</label>
                                    <input
                                        type="date"
                                        className="w-full bg-gray-50 border-2 border-transparent focus:border-[#afff00] rounded-2xl px-6 py-4 outline-none transition-all font-bold text-gray-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-gray-400 ml-1 uppercase tracking-widest italic">Number of Guests</label>
                                    <select className="w-full bg-gray-50 border-2 border-transparent focus:border-[#afff00] rounded-2xl px-6 py-4 outline-none transition-all font-bold text-gray-900 appearance-none">
                                        {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n} Guests</option>)}
                                    </select>
                                </div>
                                <button
                                    onClick={() => {
                                        const formSection = document.getElementById('booking-form');
                                        formSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }}
                                    className="w-full bg-gray-900 text-white rounded-3xl py-6 font-black text-2xl hover:bg-[#afff00] hover:text-gray-900 transition-all shadow-xl shadow-gray-100 uppercase tracking-widest active:scale-[0.98]"
                                >
                                    Book Now
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>

                {/* Section 2: Package Details Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 mt-24">
                    <div className="lg:col-span-8 space-y-20">
                        {/* Tour Overview */}
                        <div className="space-y-8">
                            <h2 className="text-5xl font-black text-gray-900 font-outfit">Tour Overview</h2>
                            <p className="text-xl text-gray-500 leading-relaxed font-medium">
                                {pkg.overview || "Experience the ultimate luxury escape with our specially designed tour package. From breathtaking landscapes to world-class hospitality, every detail has been meticulously planned to ensure your trip is nothing short of perfect. Our expert guides will take you on a journey through hidden gems and iconic landmarks, providing insights and stories that you won't find anywhere else."}
                            </p>
                        </div>

                        {/* Plan Chart (Itinerary) */}
                        <div className="space-y-12">
                            <h2 className="text-5xl font-black text-gray-900 font-outfit">Plan Chart</h2>
                            <div className="space-y-8">
                                {(pkg.itinerary || [
                                    { day: "Day 1", title: "Arrival & Transfer", detail: "Meet our representative and transfer to your luxury hotel." },
                                    { day: "Day 2", title: "City Tour & Local Sightseeing", detail: "Explore the historic landmarks and vibrant local markets." },
                                    { day: "Day 3", title: "Adventure Activities", detail: "A full day of excitement and exploration in the wild." },
                                    { day: "Day 4", title: "Leisure & Personal Time", detail: "Relax at the resort or head out for some personal shopping." },
                                    { day: "Day 5", title: "Departure", detail: "Last breakfast at the hotel and transfer to the airport." }
                                ]).map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        className="flex gap-8 group"
                                    >
                                        <div className="flex flex-col items-center">
                                            <div className="w-16 h-16 rounded-3xl bg-gray-50 flex items-center justify-center text-gray-900 font-black text-lg border border-gray-100 group-hover:bg-[#afff00] transition-colors">
                                                {idx + 1}
                                            </div>
                                            {idx < (pkg.itinerary?.length || 5) - 1 && <div className="w-1 flex-1 bg-gray-50 rounded-full my-2" />}
                                        </div>
                                        <div className="pt-3 pb-8 space-y-2">
                                            <h4 className="text-2xl font-black text-gray-900 font-outfit uppercase tracking-wider">{item.day || `Day ${idx + 1}`}: {item.title}</h4>
                                            <p className="text-lg text-gray-500 font-medium">{item.description || item.detail}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Amenities */}
                        <div className="space-y-12">
                            <h2 className="text-5xl font-black text-gray-900 font-outfit">Amenities</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                                {amenities.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 group cursor-default">
                                        <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-900 group-hover:bg-[#afff00] group-hover:scale-110 transition-all shadow-sm">
                                            {typeof item.icon === 'string' ? <CheckCircle2 size={20} /> : item.icon}
                                        </div>
                                        <span className="font-black text-gray-900 uppercase tracking-widest text-sm">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Booking Form */}
                    <div className="lg:col-span-4" id="booking-form">
                        <div className="lg:sticky lg:top-36 space-y-12">
                            <AnimatePresence>
                                {isSubmitted && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        className="bg-green-50 border border-green-200 p-8 rounded-[40px] flex items-center gap-6 text-green-800 shadow-xl shadow-green-900/5"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="text-white" size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-black text-xl font-outfit">Booking Received!</h4>
                                            <p className="font-medium opacity-80">We'll contact you shortly.</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white rounded-[48px] p-10 border border-gray-100 shadow-2xl shadow-gray-100"
                            >
                                <h3 className="text-3xl font-black text-gray-900 font-outfit mb-8 uppercase tracking-wider">Book This Trip</h3>
                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 ml-1 uppercase tracking-widest italic">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter your name"
                                            className={`w-full bg-gray-50 border-2 rounded-2xl px-6 py-4 outline-none transition-all font-bold text-gray-900 ${errors.name ? 'border-red-500' : 'border-transparent focus:border-[#afff00]'}`}
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                        {errors.name && <p className="text-red-600 text-[10px] font-black uppercase ml-1 italic">{errors.name}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 ml-1 uppercase tracking-widest italic">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="your@email.com"
                                            className={`w-full bg-gray-50 border-2 rounded-2xl px-6 py-4 outline-none transition-all font-bold text-gray-900 ${errors.email ? 'border-red-500' : 'border-transparent focus:border-[#afff00]'}`}
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                        {errors.email && <p className="text-red-600 text-[10px] font-black uppercase ml-1 italic">{errors.email}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 ml-1 uppercase tracking-widest italic">Phone Number</label>
                                        <input
                                            type="text"
                                            placeholder="+91 XXXXX XXXXX"
                                            className={`w-full bg-gray-50 border-2 rounded-2xl px-6 py-4 outline-none transition-all font-bold text-gray-900 ${errors.phone ? 'border-red-500' : 'border-transparent focus:border-[#afff00]'}`}
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        />
                                        {errors.phone && <p className="text-red-600 text-[10px] font-black uppercase ml-1 italic">{errors.phone}</p>}
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-400 ml-1 uppercase tracking-widest italic">Travel Date</label>
                                            <input
                                                type="date"
                                                className={`w-full bg-gray-50 border-2 rounded-2xl px-6 py-4 outline-none transition-all font-bold text-gray-900 ${errors.date ? 'border-red-500' : 'border-transparent focus:border-[#afff00]'}`}
                                                value={formData.date}
                                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-400 ml-1 uppercase tracking-widest italic">Travelers</label>
                                            <input
                                                type="number"
                                                min="1"
                                                className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-4 outline-none focus:border-[#afff00] transition-all font-bold text-gray-900"
                                                value={formData.travelers}
                                                onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 ml-1 uppercase tracking-widest italic">Special Notes</label>
                                        <textarea
                                            rows="3"
                                            placeholder="Any requirements?"
                                            className="w-full bg-gray-50 border-2 border-transparent focus:border-[#afff00] rounded-[24px] px-6 py-4 outline-none transition-all font-bold text-gray-900 resize-none"
                                            value={formData.notes}
                                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-gray-900 text-white rounded-3xl py-6 font-black text-2xl hover:bg-[#afff00] hover:text-gray-900 transition-all shadow-xl shadow-gray-100 uppercase tracking-widest active:scale-[0.98]"
                                    >
                                        Confirm Booking
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
