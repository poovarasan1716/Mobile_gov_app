"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Icon from "@/components/ui/AppIcon";

const examTabs = [
    { id: "all", label: "All Government Exams" },
    { id: "tnpsc", label: "Try Target Plus-in Prep" },
    { id: "gs", label: "Making Every Mark" },
    { id: "current", label: "Tell Me Not to Leave (TNBD)" },
    { id: "mock", label: "Tell Me T IF Run" },
    { id: "prev", label: "Make all Know Every" },
];

const examCards = [
    {
        id: "comprehensive",
        icon: "📚",
        color: "bg-blue-pale",
        border: "border-blue-100",
        iconBg: "bg-blue-primary",
        title: "Comprehensive Eacond",
        subtitle: "All Subjects Covered",
        description:
            "Complete study material organized subject-wise for UPSC, TNPSC, SSC and all government exams. Download PDF guides, summary sheets and topic outlines.",
        tag: "UPSC · TNPSC · SSC",
        tagColor: "bg-blue-pale text-blue-primary border-blue-200",
        link: "/study-material",
        items: ["GS Foundation Notes", "NCERT Summaries", "Topic-wise PDFs"],
    },
    {
        id: "analysis",
        icon: "📊",
        color: "bg-slate-50",
        border: "border-slate-100",
        iconBg: "bg-slate-700",
        title: "Analyze a Forces and Forces",
        subtitle: "Performance Analytics",
        description:
            "Deep analytics after every mock test. Identify weak topics, track accuracy trends, and compare your score against thousands of other aspirants.",
        tag: "Analytics · AI-Powered",
        tagColor: "bg-slate-100 text-slate-700 border-slate-200",
        link: "/test-series",
        items: ["Accuracy Tracker", "Topic Weak-spot Report", "Peer Comparison"],
    },
    {
        id: "mock",
        icon: "📝",
        color: "bg-navy-dark",
        border: "border-navy-light",
        iconBg: "bg-blue-primary",
        title: "Strategic Mock Tests",
        subtitle: "Exam-Pattern Tests",
        description:
            "Full-length mock tests modeled exactly on the real exam pattern — UPSC, TNPSC, SSC, IBPS, RRB. Timed conditions, negative marking, instant evaluation.",
        tag: "2,400+ Tests",
        tagColor: "bg-blue-primary/20 text-blue-bright border-blue-primary/30",
        link: "/test-series",
        dark: true,
        items: ["UPSC Prelims Mocks", "TNPSC Group 1-4", "SSC & Banking Tests"],
    },
];

export default function PrepareForEveryExam() {
    const [activeTab, setActiveTab] = useState("all");

    return (
        <section id="prepare" className="py-16 md:py-20 bg-white">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-10">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-pale text-blue-primary text-xs font-900 uppercase tracking-widest border border-blue-primary/20 mb-4"
                    >
                        <Icon name="AcademicCapIcon" size={12} />
                        Your Exam Roadmap
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-900 text-navy-dark tracking-tighter leading-[1.1] mb-3"
                    >
                        Prepare for{" "}
                        <span className="text-blue-primary italic">Every Exam.</span>
                    </motion.h2>
                    <p className="text-slate-500 text-base font-500 max-w-xl mx-auto">
                        Start your preparation today. Pick your exam, follow the steps, and
                        track your progress every day at one place.
                    </p>
                </div>

                {/* Horizontal Tab Pills */}
                <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar">
                    {examTabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-800 border transition-all duration-300 ${activeTab === tab.id
                                    ? "bg-blue-primary text-white border-blue-primary shadow-blue-glow"
                                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-primary/40 hover:text-blue-primary"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* 3 Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                    {examCards.map((card, i) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ y: -6 }}
                            className={`group relative rounded-2xl border-2 p-6 md:p-7 overflow-hidden transition-all duration-400 ${card.dark
                                    ? "bg-navy-dark border-navy-light"
                                    : `${card.color} ${card.border}`
                                }`}
                        >
                            {/* Icon */}
                            <div className={`w-12 h-12 ${card.iconBg} rounded-xl flex items-center justify-center mb-5 shadow-sm`}>
                                <span className="text-xl">{card.icon}</span>
                            </div>

                            {/* Tag */}
                            <span
                                className={`inline-block px-3 py-1 rounded-lg text-[10px] font-900 border uppercase tracking-wider mb-4 ${card.dark
                                        ? "bg-blue-primary/20 text-blue-bright border-blue-primary/30"
                                        : card.tagColor
                                    }`}
                            >
                                {card.tag}
                            </span>

                            <h3
                                className={`text-lg md:text-xl font-900 mb-1 leading-tight ${card.dark ? "text-white" : "text-navy-dark"
                                    }`}
                            >
                                {card.title}
                            </h3>
                            <p
                                className={`text-xs font-800 uppercase tracking-widest mb-3 ${card.dark ? "text-blue-bright" : "text-blue-primary"
                                    }`}
                            >
                                {card.subtitle}
                            </p>
                            <p
                                className={`text-sm font-500 leading-relaxed mb-5 ${card.dark ? "text-slate-400" : "text-slate-500"
                                    }`}
                            >
                                {card.description}
                            </p>

                            {/* Items list */}
                            <ul className="space-y-2 mb-6">
                                {card.items.map((item) => (
                                    <li key={item} className="flex items-center gap-2">
                                        <div
                                            className={`w-1.5 h-1.5 rounded-full ${card.dark ? "bg-blue-primary" : "bg-blue-primary"
                                                }`}
                                        />
                                        <span
                                            className={`text-sm font-700 ${card.dark ? "text-slate-300" : "text-slate-600"
                                                }`}
                                        >
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href={card.link}
                                className={`inline-flex items-center gap-2 text-sm font-900 group-hover:gap-3 transition-all ${card.dark ? "text-blue-bright" : "text-blue-primary"
                                    }`}
                            >
                                Start Prep <Icon name="ArrowRightIcon" size={15} />
                            </Link>

                            {/* Decorative blob */}
                            <div
                                className={`absolute -bottom-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity ${card.dark ? "bg-blue-primary" : "bg-blue-primary/50"
                                    }`}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
