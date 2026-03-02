"use client";

import React from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";

const topics = [
    {
        title: "Weak Topics Tracker",
        description: "Identify exactly where you lose marks. Our AI analyzes your mock tests and highlights concepts that need more attention.",
        icon: "ChartBarIcon",
        tag: "Personalized",
        bgColor: "bg-blue-pale/30",
        borderColor: "border-blue-100",
    },
    {
        title: "Syllabus Mapped Plans",
        description: "Don't get lost in the sea of resources. Get a clear roadmap that covers every line of the official exam syllabus.",
        icon: "MapIcon",
        tag: "Structured",
        bgColor: "bg-white",
        borderColor: "border-slate-100",
    },
    {
        title: "Daily Current Affairs",
        description: "Stay updated with TNPSC, UPSC, and SSC specific news analysis. Mapped to static portions for holistic preparation.",
        icon: "NewspaperIcon",
        tag: "Daily Updates",
        bgColor: "bg-white",
        borderColor: "border-slate-100",
    },
    {
        title: "Expert Review System",
        description: "Get your answers reviewed by toppers and experts. Detailed feedback on presentation and content quality.",
        icon: "CheckBadgeIcon",
        tag: "Quality Check",
        bgColor: "bg-blue-pale/20",
        borderColor: "border-blue-100",
    }
];

export default function TopicGridSection() {
    return (
        <section className="py-16 md:py-20 bg-white">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-900 text-navy-dark tracking-tighter mb-4"
                    >
                        Everything you need <br />
                        <span className="text-blue-primary">to crack any exam.</span>
                    </motion.h2>
                    <p className="text-slate-500 font-500 max-w-xl">
                        We've built a system that targets every aspect of your preparation — from identifying weak spots to mastering the syllabus.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {topics.map((topic, i) => (
                        <motion.div
                            key={topic.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-6 md:p-8 rounded-2xl border transition-all hover:shadow-premium group ${topic.bgColor} ${topic.borderColor}`}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm border border-slate-100">
                                    <Icon name={topic.icon} size={20} className="text-blue-primary" />
                                </div>
                                <span className="text-[10px] font-900 uppercase tracking-widest text-slate-400">{topic.tag}</span>
                            </div>
                            <h3 className="text-lg font-900 text-navy-dark mb-2 group-hover:text-blue-primary transition-colors">{topic.title}</h3>
                            <p className="text-sm text-slate-500 font-500 leading-relaxed">{topic.description}</p>
                            <button className="mt-4 text-xs font-900 text-blue-primary flex items-center gap-1 hover:underline">
                                Explore More <Icon name="ArrowRightIcon" size={12} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
