import React from 'react';
import { motion } from 'framer-motion';

const activityImages = [
    {
        url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
        alt: "Mountain Trekking"
    },
    {
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        alt: "Coastal Scenery"
    },
    {
        url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
        alt: "Waterfall"
    },
    {
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
        alt: "Tropical Beach"
    },
    {
        url: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&w=800&q=80",
        alt: "Forest Path"
    },
    {
        url: "https://images.unsplash.com/photo-1440778303588-435521a205bc?auto=format&fit=crop&w=800&q=80",
        alt: "Snowy Mountains"
    },
    {
        url: "https://images.unsplash.com/photo-1500835595547-94adce1677c3?auto=format&fit=crop&w=800&q=80",
        alt: "Lake Reflection"
    },
    {
        url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
        alt: "Historical Stairs"
    }
];

const Activities = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6 mb-16 text-center">
                <div className="flex justify-center mb-6">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold text-gray-600">
                        <span className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse" />
                        Our Tour Activities
                    </span>
                </div>
                <h2 className="text-4xl md:text-[64px] font-bold text-dark leading-tight max-w-5xl mx-auto font-outfit">
                    Whether you seek adventure, culture, or calm — we've got the perfect experience for every kind of traveler.
                </h2>
            </div>

            {/* Infinite Marquee Wrapper */}
            <div className="relative flex overflow-hidden">
                <motion.div
                    animate={{
                        x: [0, -1920], // Adjusted based on total image width + gaps
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="flex gap-6 whitespace-nowrap"
                >
                    {/* Render images twice for seamless loop */}
                    {[...activityImages, ...activityImages].map((img, index) => (
                        <div
                            key={index}
                            className="relative w-[300px] md:w-[450px] h-[400px] md:h-[600px] flex-shrink-0 rounded-[40px] overflow-hidden group shadow-lg bg-gray-100"
                        >
                            <img
                                src={img.url}
                                alt={img.alt}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                onError={(e) => {
                                    e.currentTarget.src = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80";
                                }}
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Activities;
