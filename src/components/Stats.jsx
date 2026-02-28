import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { label: "Happy Travelers", value: "12k+" },
    { label: "Flights Booked", value: "10k+" },
    { label: "Tours Organized", value: "5k+" },
    { label: "Year's of experience", value: "10+" }
];

const Stats = () => {
    return (
        <section className="py-20 bg-[#F8F9FA]">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 items-center">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="text-center md:text-left flex flex-col md:flex-row items-center md:items-baseline gap-4"
                        >
                            <span className="text-5xl md:text-6xl font-black text-[#afff00] font-outfit leading-none">
                                {stat.value}
                            </span>
                            <span className="text-gray-900 font-medium text-lg md:text-xl font-outfit max-w-[120px] leading-tight">
                                {stat.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
