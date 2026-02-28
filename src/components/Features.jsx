import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Globe, Cpu, Headphones, Rocket } from 'lucide-react';

const features = [
    {
        icon: <Globe className="text-accent-primary" size={32} />,
        title: "Global Connectivity",
        description: "Seamlessly travel to any corner of the globe with our exclusive teleportation and hyperloop partnerships."
    },
    {
        icon: <Shield className="text-accent-secondary" size={32} />,
        title: "Quantum Security",
        description: "Your safety and data are protected by unhackable quantum encryption throughout your entire journey."
    },
    {
        icon: <Zap className="text-accent-vibrant" size={32} />,
        title: "Instant Booking",
        description: "No more waiting. Our AI agents handle your itinerary and bookings in milliseconds, tailored to your mood."
    },
    {
        icon: <Cpu className="text-accent-primary" size={32} />,
        title: "AI Tour Guide",
        description: "Personalized AI companions provide real-time translations and deep historical insights into every site."
    },
    {
        icon: <Headphones className="text-accent-secondary" size={32} />,
        title: "24/7 Deep Support",
        description: "Always-on neural link support ready to assist you anywhere in the world, and even beyond."
    },
    {
        icon: <Rocket className="text-accent-vibrant" size={32} />,
        title: "Beyond Earth",
        description: "The first travel agency to offer commercial orbital stays and lunar excursions for the truly adventurous."
    }
];

const Features = () => {
    return (
        <section id="about" className="py-32 bg-dark relative overflow-hidden">
            {/* Decorative Orbs */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-accent-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent-secondary/5 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black mb-6"
                    >
                        Travel Reimagined <br />
                        <span className="text-accent-primary">Through Technology</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-white/40 text-lg max-w-2xl mx-auto"
                    >
                        We combine high-end luxury with cutting-edge technology to create experiences that were once only possible in science fiction.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                            className="p-10 rounded-[32px] glass border-white/5 hover:border-accent-primary/20 hover:bg-white/[0.07] transition-all group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-accent-primary/10 transition-all">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-accent-primary transition-colors">{feature.title}</h3>
                            <p className="text-white/40 leading-relaxed font-medium">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
