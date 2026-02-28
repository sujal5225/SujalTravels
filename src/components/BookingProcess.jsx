import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const steps = [
    {
        number: "01",
        title: "Browse Tours",
        description: "Explore our wide range of destinations and tour packages by theme, region, or activity.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    },
    {
        number: "02",
        title: "Select a Package",
        description: "Click on the tour you love to view full details including itinerary, pricing, and inclusions.",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=80",
    },
    {
        number: "03",
        title: "Confirm & Pay",
        description: "Once you're happy with everything, confirm your booking with our secure payment.",
        image: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=800&q=80",
    },
    {
        number: "04",
        title: "Pack & Travel",
        description: "We handle all the logistics so you can relax and enjoy your journey from day one.",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
    }
];

const BookingProcess = () => {
    return (
        <section className="py-32 bg-white">
            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-24">
                    <div className="flex justify-center mb-6">
                        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-gray-100 bg-gray-50/50 text-sm font-semibold text-gray-900">
                            <Plus size={14} className="text-gray-400" />
                            Booking Process
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-[64px] font-bold text-gray-900 leading-tight max-w-4xl mx-auto font-outfit">
                        Follow these simple steps to reserve your trip with ease.
                    </h2>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.2, // Stagger effect
                                ease: [0.21, 1.11, 0.81, 0.99] // Custom premium ease
                            }}
                            className="bg-white rounded-[40px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-500 group"
                        >
                            <div className="p-10">
                                <span className="text-4xl font-bold text-gray-900 mb-20 block font-outfit">
                                    {step.number}
                                </span>

                                <div className="space-y-6">
                                    <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden">
                                        <img
                                            src={step.image}
                                            alt={step.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <h3 className="text-2xl font-bold text-gray-900 font-outfit">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-500 leading-relaxed text-sm">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BookingProcess;
