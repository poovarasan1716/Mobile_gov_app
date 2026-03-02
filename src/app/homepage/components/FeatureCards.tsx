"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Icon from "@/components/ui/AppIcon";

const features = [
    {
        id: "study",
        emoji: "📖",
        illustrationBg: "bg-blue-pale",
        title: "Comprehensive Study Material",
        description:
            "Well-organized, syllabus-mapped study notes for every government exam. Clear explanations, important points highlighted, and no unnecessary clutter.",
        points: [
            "Comprehensive Study Articles",
            "Daily Multi-topic Study Material",
            "Best Daily Source Articles",
        ],
        cta: "Get Study Material",
        ctaHref: "/study-material",
        color: "blue",
        illustration: (
            <div className="w-full h-36 bg-blue-pale rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex items-end justify-center pb-0">
                    <div className="flex gap-2 items-end">
                        <div className="w-8 bg-blue-200 rounded-t-lg" style={{ height: "60px" }} />
                        <div className="w-8 bg-blue-primary rounded-t-lg" style={{ height: "90px" }} />
                        <div className="w-8 bg-blue-300 rounded-t-lg" style={{ height: "70px" }} />
                        <div className="w-8 bg-blue-400 rounded-t-lg" style={{ height: "80px" }} />
                        <div className="w-8 bg-blue-primary rounded-t-lg" style={{ height: "110px" }} />
                    </div>
                </div>
                <div className="absolute top-4 left-4 bg-white rounded-lg p-2 shadow-sm">
                    <span className="text-2xl">📚</span>
                </div>
                <div className="absolute top-4 right-4 bg-blue-primary text-white text-[10px] font-900 px-2 py-1 rounded-lg">
                    340+ PDFs
                </div>
            </div>
        ),
    },
    {
        id: "affairs",
        emoji: "📰",
        illustrationBg: "bg-slate-900",
        title: "Daily Current Affairs",
        description:
            "Morning dose of curated current affairs mapped to your target exam syllabus. The Hindu, PIB, Indian Express analysis tailored for UPSC & TNPSC.",
        points: [
            "Daily Current Affairs",
            "Most-asked Daily Current Affairs",
            "Best Daily Current Affairs",
        ],
        cta: "Explore Current Affairs",
        ctaHref: "/study-material",
        color: "slate",
        illustration: (
            <div className="w-full h-36 bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.1) 0px, rgba(255,255,255,0.1) 1px, transparent 1px, transparent 20px)",
                    }}
                />
                <div className="text-center">
                    <span className="text-4xl">📰</span>
                    <p className="text-white text-xs font-900 mt-2">NEWS</p>
                </div>
                <div className="absolute top-3 right-3 bg-green-400 text-navy-dark text-[9px] font-900 px-2 py-0.5 rounded-full">
                    LIVE
                </div>
                <div className="absolute bottom-3 left-3 flex gap-1">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-1 bg-white/30 rounded-full" style={{ width: `${20 + i * 12}px` }} />
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: "mock",
        emoji: "✅",
        illustrationBg: "bg-blue-pale",
        title: "Strategic Mock Tests",
        description:
            "Full-length and sectional mock tests designed exactly like the real exam. Take tests, get instant results, and study the explanation for every question.",
        points: [
            "Strategic Mock Tests",
            "Strategic Mock Tests",
            "Comprehensive Mock Tests",
        ],
        cta: "Start Free Test",
        ctaHref: "/test-series",
        color: "blue",
        illustration: (
            <div className="w-full h-36 bg-blue-pale rounded-xl relative overflow-hidden flex items-center justify-center">
                <div className="relative">
                    <div className="w-20 h-20 rounded-full border-8 border-blue-primary/20 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full border-4 border-blue-primary flex items-center justify-center">
                            <span className="text-blue-primary font-900 text-sm">82%</span>
                        </div>
                    </div>
                    <div
                        className="absolute inset-0 rounded-full"
                        style={{
                            background: `conic-gradient(#1a73e8 0% 82%, transparent 82% 100%)`,
                            borderRadius: "50%",
                            opacity: 0.15,
                        }}
                    />
                </div>
                <div className="absolute top-3 right-4 bg-white rounded-lg shadow-sm p-2">
                    <span className="text-lg">✅</span>
                </div>
                <div className="absolute bottom-3 left-4 bg-blue-primary text-white text-[9px] font-900 px-2 py-1 rounded-lg">
                    2,400+ Tests
                </div>
            </div>
        ),
    },
];

export default function FeatureCards() {
    return (
        <section className="py-16 md:py-20 bg-slate-50">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-pale text-blue-primary text-xs font-900 uppercase tracking-widest border border-blue-primary/20 mb-4"
                    >
                        <Icon name="SparklesIcon" size={12} />
                        Simple & Complete
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-900 text-navy-dark tracking-tighter leading-[1.1] mb-3"
                    >
                        Everything you need to{" "}
                        <span className="text-blue-primary italic">crack any exam.</span>
                    </motion.h2>
                    <p className="text-slate-500 text-base font-500 max-w-2xl mx-auto">
                        A clear, step-by-step preparation system — just like GeeksForGeeks makes complex topics simple. Everything in one place, zero confusion.
                    </p>
                </div>

                {/* 3 Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                    {features.map((f, i) => (
                        <motion.div
                            key={f.id}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-premium hover:-translate-y-2 transition-all duration-400 group"
                        >
                            {/* Illustration area */}
                            <div className="p-4 pb-0">
                                {f.illustration}
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-lg font-900 text-navy-dark mb-2">{f.title}</h3>
                                <p className="text-sm text-slate-500 font-500 leading-relaxed mb-5">
                                    {f.description}
                                </p>

                                {/* Bullet points */}
                                <ul className="space-y-2 mb-6">
                                    {f.points.map((point, pi) => (
                                        <li key={pi} className="flex items-center gap-2.5">
                                            <div className="w-5 h-5 rounded-full bg-blue-pale border border-blue-primary/20 flex items-center justify-center shrink-0">
                                                <Icon name="CheckIcon" size={10} className="text-blue-primary" />
                                            </div>
                                            <span className="text-sm font-700 text-slate-600">{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href={f.ctaHref}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-primary text-white rounded-xl text-sm font-900 hover:bg-blue-deep transition-all duration-300 shadow-sm group-hover:shadow-blue-glow"
                                >
                                    {f.cta}
                                    <Icon name="ArrowRightIcon" size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
