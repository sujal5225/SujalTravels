import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

const Reviews = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const reviewers = [
        {
            id: 1,
            name: "Aarav Sharma",
            stars: 5,
            text: "Traveling with this agency was a dream come true. They created a personalized itinerary that balanced adventure and relaxation, making every day special."
        },
        {
            id: 2,
            name: "Priya Mehta",
            stars: 5,
            text: "What stood out the most was their personal attention. They listened to what I wanted and delivered beyond expectations. A truly stress-free holiday that I will remember forever."
        },
        {
            id: 3,
            name: "Rohan Verma",
            stars: 5,
            text: "The safari in Tanzania was breathtaking. Every detail, from the luxury tents to the expert guides, was handled with such professionalism. Simply world-class."
        },
        {
            id: 4,
            name: "Ananya Kapoor",
            stars: 5,
            text: "Our trip to Japan was perfectly organized. The mix of traditional culture and modern city life was exactly what we were looking for. Highly recommend their services!"
        },
        {
            id: 5,
            name: "Kunal Singh",
            stars: 5,
            text: "Crystal clear turquoise waters and pristine beaches – our Maldives trip was pure bliss. Thank you for making our honeymoon so incredibly special."
        }
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % reviewers.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + reviewers.length) % reviewers.length);
    };

    // Get the two reviews currently being displayed
    const visibleReviews = [
        reviewers[currentIndex],
        reviewers[(currentIndex + 1) % reviewers.length]
    ];

    return (
        <section className="py-24 bg-[#051121] overflow-hidden">
            <div className="container mx-auto px-6">
                {/* Badge */}
                <div className="flex justify-center mb-6">
                    <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-white">
                        <Plus size={14} className="text-white/40" />
                        Travelers Review
                    </span>
                </div>

                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight max-w-2xl mx-auto font-outfit">
                        Reviews from the adventures how we've made journeys unforgettable.
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Rating Card (Static) */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-[40px] flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="text-8xl font-bold text-white mb-6 font-outfit">5.0</h3>
                            <p className="text-white/70 mb-12 text-lg leading-relaxed font-outfit">
                                Discover how we've helped travelers create memories that last a lifetime.
                            </p>

                            <div className="mb-10">
                                <h4 className="text-2xl font-bold text-white mb-6 font-outfit">Pixooadvisor</h4>
                                <div className="flex -space-x-3 mb-6">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-12 h-12 rounded-full border-2 border-[#051121] overflow-hidden">
                                            <img src={`https://i.pravatar.cc/150?u=reviewer${i}`} alt="user" className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                    <div className="w-12 h-12 rounded-full border-2 border-[#051121] bg-white flex items-center justify-center text-[#051121] text-sm font-bold">
                                        55+
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex gap-0.5">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <Star key={i} size={16} fill="white" className="text-white" />
                                        ))}
                                    </div>
                                    <span className="text-white/50 text-sm font-outfit">Trusted by Pixooadvisor</span>
                                </div>
                            </div>
                        </div>

                        <button className="w-full bg-white text-[#051121] py-4 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-white/10 transition-all font-outfit">
                            Leave a Review
                        </button>
                    </motion.div>

                    {/* Review Slider Section (2 cards) */}
                    <div className="lg:col-span-2 relative">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                            <AnimatePresence mode="wait">
                                {visibleReviews.map((review, index) => (
                                    <motion.div
                                        key={`${review.id}-${index}`}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.4, delay: index * 0.1 }}
                                        className="bg-white/5 backdrop-blur-sm border border-white/10 p-10 rounded-[40px] flex flex-col justify-between h-full group hover:bg-white/10 transition-all duration-500"
                                    >
                                        <div>
                                            <div className="flex gap-1 mb-10">
                                                {[1, 2, 3, 4, 5].map((i) => (
                                                    <Star key={i} size={24} fill="white" className="text-white" />
                                                ))}
                                            </div>
                                            <p className="text-white text-2xl font-medium leading-normal mb-12 font-outfit">
                                                {review.text}
                                            </p>
                                        </div>
                                        <h4 className="text-white text-xl font-bold font-outfit">{review.name}</h4>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Slider Navigation Bar */}
                <div className="flex items-center justify-between mt-12">
                    {/* Progress Indicator Line */}
                    <div className="flex-1 max-w-[400px] h-[1px] bg-white/10 relative overflow-hidden">
                        <motion.div
                            className="absolute top-0 left-0 h-full bg-white transition-all duration-500"
                            style={{
                                width: `${((currentIndex + 2) / reviewers.length) * 100}%`,
                                minWidth: '40%'
                            }}
                        />
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4">
                        <button
                            onClick={prevSlide}
                            className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-[#051121] transition-all group"
                        >
                            <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-[#051121] transition-all group"
                        >
                            <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Reviews;
