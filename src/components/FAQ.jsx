import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="mb-4">
            <button
                onClick={onClick}
                className={`w-full text-left px-8 py-6 rounded-[24px] bg-white transition-all duration-300 flex items-center justify-between group ${isOpen ? 'shadow-sm' : 'hover:shadow-md'}`}
            >
                <span className="text-[#051121] text-lg font-semibold font-outfit">
                    {question}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-[#051121] text-white' : 'bg-gray-100 text-[#051121]'}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                    >
                        <div className="px-8 py-6 bg-white rounded-b-[24px] -mt-6">
                            <p className="text-[#051121]/70 leading-relaxed font-outfit text-lg">
                                {answer}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const questions = [
        {
            question: "How do I book a tour?",
            answer: "You can book directly through our website by selecting your preferred package and completing the checkout process. Alternatively, you can contact our travel expert for personalized assistance."
        },
        {
            question: "Is my payment secure?",
            answer: "Yes, all payments are processed through secure and encrypted gateways to ensure complete protection of your personal and financial information."
        },
        {
            question: "What’s your cancellation policy?",
            answer: "We offer flexible cancellation policies depending on the package selected. You can cancel within the specified timeframe for a partial or full refund. Please review the package details for exact terms."
        },
        {
            question: "Do you provide international tours?",
            answer: "Yes, we offer both domestic and international travel packages across multiple destinations worldwide."
        }
    ];

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-[#F8F9FA]">
            <div className="container mx-auto px-6 max-w-4xl">
                {/* Badge */}
                <div className="flex justify-center mb-6">
                    <span className="inline-flex items-center gap-2 px-6 py-2 rounded-full border border-[#051121]/10 bg-white text-sm font-semibold text-[#051121]">
                        <Plus size={14} className="text-[#051121]/40" />
                        FAQ
                    </span>
                </div>

                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#051121] leading-tight font-outfit max-w-2xl mx-auto">
                        Everything you need to know was clearly answered.
                    </h2>
                </div>

                {/* FAQ List */}
                <div className="mb-20">
                    {questions.map((item, index) => (
                        <FAQItem
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            isOpen={openIndex === index}
                            onClick={() => toggleAccordion(index)}
                        />
                    ))}
                </div>

                {/* Bottom Button */}
                <div className="flex justify-center">
                    <button className="bg-[#051121] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#051121]/90 transition-all font-outfit shadow-xl shadow-[#051121]/10">
                        Contact Travel Expert
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
