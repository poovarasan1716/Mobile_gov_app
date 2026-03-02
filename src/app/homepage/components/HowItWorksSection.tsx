"use client";

import React from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import Link from "next/link";

const steps = [
    {
        step: 1,
        icon: "MagnifyingGlassIcon",
        title: "Choose Your Exam",
        description:
            "Browse from 50+ government exams — UPSC, TNPSC, SSC, IBPS, RRB, State PSCs. Select your target and we'll show the exact syllabus and exam pattern.",
        tag: "Start Here",
        tagColor: "bg-blue-pale text-blue-primary border-blue-200",
        iconBg: "bg-blue-primary",
    },
    {
        step: 2,
        icon: "BookOpenIcon",
        title: "Study from Structured Notes",
        description:
            "Access topic-wise notes, NCERT summaries, previous year question (PYQ) analysis, and current affairs — all mapped to the official syllabus.",
        tag: "Study Smart",
        tagColor: "bg-green-50 text-green-700 border-green-200",
        iconBg: "bg-green-600",
    },
    {
        step: 3,
        icon: "ClipboardDocumentCheckIcon",
        title: "Practice with Mock Tests",
        description:
            "Take full-length mock tests and topic-wise quizzes designed exactly like real exam papers. Timed conditions, same difficulty level.",
        tag: "Mock Tests",
        tagColor: "bg-orange-50 text-orange-700 border-orange-200",
        iconBg: "bg-orange-500",
    },
    {
        step: 4,
        icon: "ChartBarIcon",
        title: "Analyze Your Performance",
        description:
            "Get a detailed report after every test: accuracy, time spent per question, weak areas, rank among other students preparing for the same exam.",
        tag: "Analytics",
        tagColor: "bg-purple-50 text-purple-700 border-purple-200",
        iconBg: "bg-purple-600",
    },
    {
        step: 5,
        icon: "ArrowPathIcon",
        title: "Revise Weak Topics",
        description:
            "Our smart revision system identifies your weak areas and pushes targeted questions. Spaced repetition ensures nothing is forgotten before exam day.",
        tag: "Smart Revision",
        tagColor: "bg-red-50 text-red-700 border-red-200",
        iconBg: "bg-red-500",
    },
    {
        step: 6,
        icon: "TrophyIcon",
        title: "Clear the Exam & Get Selected",
        description:
            "With consistent daily practice and structured preparation, walk into the exam hall with full confidence. Join 847+ selections from our platform in 2024.",
        tag: "Goal Achieved",
        tagColor: "bg-amber-50 text-amber-700 border-amber-200",
        iconBg: "bg-amber-500",
    },
];

const examQuickLinks = [
    { name: "UPSC CSE Syllabus", href: "/study-material", icon: "DocumentTextIcon" },
    { name: "TNPSC Group 1 Notes", href: "/study-material", icon: "BookOpenIcon" },
    { name: "SSC CGL Mock Test", href: "/test-series", icon: "ClipboardDocumentCheckIcon" },
    { name: "IBPS PO Practice", href: "/test-series", icon: "BanknotesIcon" },
    { name: "RRB NTPC Quiz", href: "/test-series", icon: "AcademicCapIcon" },
    { name: "Previous Year Papers", href: "/study-material", icon: "ArchiveBoxIcon" },
];

export default function HowItWorksSection() {
    return (
        <section className="py-12 md:py-16 lg:py-20 bg-cream/40" id="how-it-works" aria-labelledby="steps-heading">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-10 md:mb-14">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-pale text-blue-primary text-xs font-900 uppercase tracking-widest border border-blue-primary/20 mb-4"
                    >
                        <Icon name="ListBulletIcon" size={12} />
                        Simple & Clear Steps
                    </motion.span>
                    <motion.h2
                        id="steps-heading"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-900 text-navy-dark tracking-tighter leading-[1.1] mb-4"
                    >
                        How to Prepare &{" "}
                        <span className="gradient-text-blue italic">Crack Any Exam.</span>
                    </motion.h2>
                    <p className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-500">
                        A clear, proven process — just like GeeksForGeeks explains concepts step-by-step. No confusion, no overload. Just follow the steps.
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-12">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.step}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="relative bg-white rounded-2xl border border-slate-100 p-6 md:p-7 shadow-sm hover:shadow-premium hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
                        >
                            {/* Step number watermark */}
                            <span className="absolute -right-3 -top-3 text-8xl font-900 text-slate-50 select-none leading-none group-hover:text-blue-primary/5 transition-colors">
                                {step.step}
                            </span>

                            <div className="relative z-10">
                                {/* Icon + tag row */}
                                <div className="flex items-start justify-between mb-5">
                                    <div className={`w-12 h-12 rounded-xl ${step.iconBg} flex items-center justify-center shadow-sm`}>
                                        <Icon name={step.icon} size={22} className="text-white" />
                                    </div>
                                    <span className={`exam-pill border ${step.tagColor} text-[10px]`}>
                                        {step.tag}
                                    </span>
                                </div>

                                {/* Step number + title */}
                                <div className="flex items-center gap-2.5 mb-3">
                                    <span className="w-7 h-7 rounded-full bg-navy-dark text-white text-xs font-900 flex items-center justify-center shrink-0">
                                        {step.step}
                                    </span>
                                    <h3 className="text-base md:text-lg font-900 text-navy-dark leading-tight">{step.title}</h3>
                                </div>

                                <p className="text-sm text-slate-500 font-500 leading-relaxed">{step.description}</p>

                                {/* Divider line at bottom */}
                                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-800 text-blue-primary">
                                    <span>Step {step.step} of {steps.length}</span>
                                    <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-primary rounded-full"
                                            style={{ width: `${(step.step / steps.length) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Access Links — GeeksForGeeks style */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-navy-dark rounded-2xl p-6 md:p-8"
                >
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6">
                        <div>
                            <p className="text-white font-900 text-lg">Quick Start Links</p>
                            <p className="text-slate-400 text-sm font-500">Jump directly to exam-specific prep material</p>
                        </div>
                        <Link href="/study-material" className="md:ml-auto btn-primary py-3 px-6 rounded-xl text-sm font-900">
                            View All Exams →
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                        {examQuickLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="flex flex-col items-center gap-2 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-primary hover:border-blue-primary transition-all duration-300 group text-center"
                            >
                                <Icon name={link.icon} size={20} className="text-blue-bright group-hover:text-white transition-colors" />
                                <span className="text-[11px] font-800 text-slate-400 group-hover:text-white transition-colors leading-tight">{link.name}</span>
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
