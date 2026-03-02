"use client";

import React from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import AppImage from "@/components/ui/AppImage";

const testimonials = [
    {
        name: "M. A. Lakshmi",
        role: "Selected, MPSC",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lakshmi",
        quote: "The system is designed for results. The syllabus mapping saved me months of directionless reading. Truly the best platform for state PSC aspirants.",
        verified: true,
    },
    {
        name: "V. Vinoth Kumar",
        role: "Selected, TNPSC Group 1",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vinoth",
        quote: "The mock test level matches the real exam difficulty. The detailed explanations helped me fix my conceptual errors in the final few weeks.",
        verified: true,
    },
];

export default function TestimonialsSection() {
    return (
        <section className="py-16 md:py-20 bg-white border-t border-slate-100">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-900 text-navy-dark tracking-tighter"
                    >
                        Testimonial
                    </motion.h2>

                    <div className="flex items-center gap-12 md:gap-16">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-4xl font-900 text-navy-dark">847+</p>
                            <p className="text-[10px] font-800 text-slate-400 uppercase tracking-widest mt-1">Selections in 2024</p>
                        </motion.div>
                        <div className="h-10 w-px bg-slate-200" />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            <p className="text-4xl font-900 text-navy-dark">50+</p>
                            <p className="text-[10px] font-800 text-slate-400 uppercase tracking-widest mt-1">Exams Covered</p>
                        </motion.div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 relative group transition-all hover:shadow-premium"
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                        <AppImage src={t.image} alt={t.name} width={48} height={48} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-900 text-navy-dark">{t.name}</h3>
                                        <p className="text-[10px] font-700 text-blue-primary uppercase tracking-widest">{t.role}</p>
                                    </div>
                                </div>
                                {t.verified && (
                                    <span className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-[8px] font-900 text-slate-400 uppercase tracking-widest">
                                        Verified
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-slate-600 font-500 leading-relaxed italic">"{t.quote}"</p>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center gap-1.5 mt-10">
                    {[1, 2, 3, 4, 5].map((dot) => (
                        <div key={dot} className={`w-1.5 h-1.5 rounded-full ${dot === 1 ? 'bg-blue-primary' : 'bg-slate-200'}`} />
                    ))}
                </div>
            </div>
        </section>
    );
}