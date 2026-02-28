import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight, ChevronLeft, ChevronRight, Linkedin, Instagram, Facebook, Plane, MapPin, ShieldCheck, Headphones, Star } from 'lucide-react';

const AccordionItem = ({ title, content, isOpen, onClick }) => (
    <div className="mb-4">
        <button
            onClick={onClick}
            className={`w-full text-left px-8 py-5 rounded-[20px] bg-white/5 border border-white/10 transition-all duration-300 flex items-center justify-between group ${isOpen ? 'bg-white/10' : 'hover:bg-white/10'}`}
        >
            <span className="text-white text-lg font-semibold font-outfit">{title}</span>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-white text-[#051121]' : 'bg-white/10 text-white'}`}>
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
            </div>
        </button>
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                >
                    <div className="px-8 py-4 text-white/70 leading-relaxed font-outfit">
                        {content}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

const DestinationCard = ({ image, title, sub, desc, icon: Icon }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="group bg-white rounded-[32px] overflow-hidden shadow-xl shadow-black/5"
    >
        <div className="relative h-72 overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-2 rounded-xl">
                <Icon size={20} className="text-[#051121]" />
            </div>
        </div>
        <div className="p-8">
            <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#051121]/40 transition-colors group-hover:text-[#051121]">{sub}</span>
            </div>
            <h3 className="text-2xl font-bold text-[#051121] mb-3 font-outfit">{title}</h3>
            <p className="text-[#051121]/60 leading-relaxed">{desc}</p>
        </div>
    </motion.div>
);

const TeamCard = ({ name, role, img }) => (
    <div className="px-4 h-full">
        <div className="bg-white rounded-[32px] p-8 shadow-xl shadow-black/5 h-full flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-[#F8F9FA] shadow-lg">
                <img src={img} alt={name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <h3 className="text-xl font-bold text-[#051121] mb-1 font-outfit">{name}</h3>
            <p className="text-[#051121]/50 text-sm font-semibold mb-6 uppercase tracking-wider">{role}</p>
            <div className="flex gap-4 mt-auto">
                <a href="#" className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center text-[#051121] hover:bg-[#051121] hover:text-white transition-all"><Linkedin size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center text-[#051121] hover:bg-[#051121] hover:text-white transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center text-[#051121] hover:bg-[#051121] hover:text-white transition-all"><Facebook size={18} /></a>
            </div>
        </div>
    </div>
);

const About = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const [activeTeamIndex, setActiveTeamIndex] = useState(0);
    const sliderRef = useRef(null);

    const brandFeatures = [
        { title: "24/7 Concierge Support", content: "Our dedicated support team is available around the clock to assist you with any request, from last-minute bookings to real-time travel updates." },
        { title: "Curated Destinations", content: "We handpick every destination based on quality, authenticity, and uniqueness, ensuring your journey is nothing short of extraordinary." },
        { title: "Trusted Local Experts", content: "Our global network of local guides and experts provides insider knowledge that typical tour books can't offer." }
    ];

    const team = [
        { name: "Arjun Mehta", role: "Founder & Travel Strategist", img: "/team-arjun.png" },
        { name: "Priya Sharma", role: "Luxury Travel Specialist", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" },
        { name: "Rohan Kapoor", role: "International Tour Expert", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" },
        { name: "Ananya Iyer", role: "Destination Curator", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" },
        { name: "Vikram Singh", role: "Adventure Travel Planner", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
        { name: "Neha Verma", role: "Customer Experience Manager", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400" }
    ];

    // Auto-slider for team
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveTeamIndex((prev) => (prev + 1) % (team.length - 2)); // Show 3 on desktop logic
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setActiveTeamIndex((prev) => (prev + 1) % (team.length - 2));
    const prevSlide = () => setActiveTeamIndex((prev) => (prev - 1 + (team.length - 2)) % (team.length - 2));

    return (
        <div className="bg-white overflow-x-hidden">
            {/* 1. HERO SECTION */}
            <section className="relative w-full h-[100vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("/about-hero-bg.png")' }}>
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                </div>
                <div className="relative z-10 text-center px-6 max-w-5xl">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 font-outfit"
                    >
                        We design intentional <br className="hidden md:block" /> travel experiences
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto font-outfit leading-relaxed"
                    >
                        From handpicked destinations to seamless logistics, our mission is to make every journey personal, meaningful, and unforgettable.
                    </motion.p>
                </div>
            </section>

            {/* 2. BRAND STORY SECTION (Dark Blue) */}
            <section className="py-24 bg-[#051121] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[50%] h-full opacity-10 pointer-events-none">
                    <div className="w-full h-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[length:24px_24px]" />
                </div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-semibold text-white mb-8 font-outfit uppercase tracking-widest">
                                <Plus size={14} className="text-white/40" />
                                Our Story
                            </span>
                            <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 leading-tight font-outfit">
                                We’re your global <br /> journey managers.
                            </h2>
                            <div className="space-y-6 text-white/70 text-lg leading-relaxed font-outfit mb-12">
                                <p>At Sujal Travels, we believe travel should be intentional, inspiring, and effortless. We specialize in crafting personalized experiences that go beyond sightseeing — blending comfort, culture, and curated detail in every trip.</p>
                                <p>From luxury escapes and adventure tours to hidden gems and cultural deep-dives, we design every journey around what matters most to you.</p>
                                <p>We believe travel should be easy, safe, and rich with experience. That’s why we handle every detail from planning to booking.</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white/5 p-4 rounded-[40px] border border-white/10"
                        >
                            <div className="rounded-[32px] overflow-hidden mb-12 shadow-2xl relative group">
                                <img src="/brand-story.png" alt="Travel" className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                    <h3 className="text-2xl font-bold text-white font-outfit">Crafting Tomorrow's Memories</h3>
                                </div>
                            </div>

                            <div className="space-y-2">
                                {brandFeatures.map((f, i) => (
                                    <AccordionItem
                                        key={i}
                                        title={f.title}
                                        content={f.content}
                                        isOpen={openIndex === i}
                                        onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 3. DESTINATION EXPERIENCE CARDS */}
            <section className="py-24 bg-[#F8F9FA]">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#051121]/10 bg-white text-sm font-semibold text-[#051121] mb-6 font-outfit uppercase tracking-widest">
                            <Plus size={14} className="text-[#051121]/40" />
                            Featured Stays
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#051121] leading-tight font-outfit max-w-4xl mx-auto">
                            Stay where comfort meets character. Each hotel for its style, service, and sense of place.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <DestinationCard
                            image="/dest-villa.png"
                            sub="Private Stay"
                            title="Private Villa"
                            desc="Experience ultimate luxury and privacy in our handpicked Mediterranean villas."
                            icon={ShieldCheck}
                        />
                        <DestinationCard
                            image="/dest-jungle.png"
                            sub="Eco Escape"
                            title="Jungle View"
                            desc="Reconnect with nature in our stunning jungle resorts with panoramic rainforest views."
                            icon={MapPin}
                        />
                        <DestinationCard
                            image="/dest-beach.png"
                            sub="Island Paradise"
                            title="Beach View"
                            desc="Wake up to the sound of waves in our curated beachfront bungalows on private islands."
                            icon={Plane}
                        />
                    </div>
                </div>
            </section>

            {/* 4. MEET THE TEAM (Indian Profiles + Slider) */}
            <section className="py-24 bg-white overflow-hidden relative">
                {/* Background decorative elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03] pointer-events-none">
                    <div className="w-full h-full border-[100px] border-[#051121] rounded-full scale-150" />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div>
                            <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#051121]/10 bg-white text-sm font-semibold text-[#051121] mb-6 font-outfit uppercase tracking-widest">
                                <Plus size={14} className="text-[#051121]/40" />
                                Meet The Team
                            </span>
                            <h2 className="text-4xl md:text-6xl font-bold text-[#051121] leading-tight font-outfit">
                                Our team is a blend <br className="hidden md:block" /> of meticulous planners.
                            </h2>
                        </div>
                        <div className="max-w-md">
                            <p className="text-[#051121]/60 text-lg leading-relaxed font-outfit">
                                Our team is a blend of seasoned travelers, cultural insiders, and meticulous planners dedicated to your perfect journey.
                            </p>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="overflow-hidden py-4 -mx-4">
                            <motion.div
                                animate={{ x: `-${activeTeamIndex * (100 / 3)}%` }} // Logic for desktop (showing 3)
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="flex"
                            >
                                {team.map((member, i) => (
                                    <div key={i} className="min-w-full md:min-w-[50%] lg:min-w-[33.333%] shrink-0">
                                        <TeamCard {...member} />
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Navigation Arrows */}
                        <div className="flex justify-center gap-4 mt-12">
                            <button
                                onClick={prevSlide}
                                className="w-14 h-14 rounded-full border border-[#051121]/10 flex items-center justify-center text-[#051121] hover:bg-[#051121] hover:text-white transition-all shadow-lg"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="w-14 h-14 rounded-full border border-[#051121]/10 flex items-center justify-center text-[#051121] hover:bg-[#051121] hover:text-white transition-all shadow-lg"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>

                        {/* Pagination Dots */}
                        <div className="flex justify-center gap-2 mt-8">
                            {Array.from({ length: team.length - 2 }).map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveTeamIndex(i)}
                                    className={`h-2 rounded-full transition-all duration-300 ${activeTeamIndex === i ? 'w-8 bg-[#051121]' : 'w-2 bg-[#051121]/20'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Pre-Footer */}
            <section className="py-24 bg-[#051121]">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 font-outfit">Ready to write your next chapter?</h2>
                        <button className="bg-white text-[#051121] px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-all shadow-2xl flex items-center gap-3 mx-auto">
                            Plan Your Trip <ArrowUpRight size={24} />
                        </button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
