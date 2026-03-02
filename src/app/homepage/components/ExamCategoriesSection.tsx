"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Icon from "@/components/ui/AppIcon";

const examData = [
    {
        category: "Central Government Exams",
        icon: "BuildingLibraryIcon",
        color: "blue",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200",
        headerBg: "bg-blue-primary",
        exams: [
            {
                name: "UPSC CSE (IAS/IPS/IFS)",
                fullName: "Civil Services Examination",
                body: "Union Public Service Commission",
                link: "/study-material",
                popular: true,
                steps: [
                    "Prelims: GS Paper I + CSAT (Objective)",
                    "Mains: 9 Papers (GS I-IV, Essay, Optional)",
                    "Interview / Personality Test (275 marks)",
                ],
                vacancies: "~1,000+",
                salary: "₹56,100 – ₹2,50,000",
            },
            {
                name: "SSC CGL",
                fullName: "Combined Graduate Level Examination",
                body: "Staff Selection Commission",
                link: "/test-series",
                popular: true,
                steps: [
                    "Tier I: Objective (Quant, English, GI, GK)",
                    "Tier II: Objective (Quant, English, Statistics)",
                    "Tier III: Descriptive Paper (Hindi/English)",
                ],
                vacancies: "~17,000+",
                salary: "₹25,500 – ₹1,51,100",
            },
            {
                name: "SSC CHSL",
                fullName: "Combined Higher Secondary Level",
                body: "Staff Selection Commission",
                link: "/test-series",
                steps: [
                    "Tier I: Objective (Quant, English, GI, GK)",
                    "Tier II: Descriptive Paper",
                    "Skill Test / Typing Test",
                ],
                vacancies: "~3,000+",
                salary: "₹19,900 – ₹63,200",
            },
            {
                name: "SSC MTS",
                fullName: "Multi-Tasking Staff Examination",
                body: "Staff Selection Commission",
                link: "/test-series",
                steps: [
                    "Paper I: Objective (Numerical Aptitude, GI, GK, English)",
                    "Paper II: Descriptive (Short Essay/Letter)",
                ],
                vacancies: "~10,000+",
                salary: "₹18,000 – ₹56,900",
            },
            {
                name: "UPSC NDA",
                fullName: "National Defence Academy",
                body: "Union Public Service Commission",
                link: "/study-material",
                steps: [
                    "Written: Maths + General Ability Test",
                    "SSB Interview (5 days)",
                    "Medical Examination",
                ],
                vacancies: "~400+",
                salary: "₹56,100+",
            },
            {
                name: "UPSC CDS",
                fullName: "Combined Defence Services",
                body: "Union Public Service Commission",
                link: "/study-material",
                steps: [
                    "Written: English, GK, Elementary Mathematics",
                    "SSB Interview",
                    "Medical Test",
                ],
                vacancies: "~350+",
                salary: "₹56,100+",
            },
        ],
    },
    {
        category: "Banking & Insurance Exams",
        icon: "BanknotesIcon",
        color: "green",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
        headerBg: "bg-green-exam",
        exams: [
            {
                name: "IBPS PO",
                fullName: "Probationary Officer",
                body: "Institute of Banking Personnel Selection",
                link: "/test-series",
                popular: true,
                steps: [
                    "Prelims: Reasoning, Quant, English",
                    "Mains: Reasoning, Quant, English, GA, Computer",
                    "Interview (IBPS + Bank)",
                ],
                vacancies: "~4,000+",
                salary: "₹36,000 – ₹63,840",
            },
            {
                name: "IBPS Clerk",
                fullName: "Clerical Cadre",
                body: "Institute of Banking Personnel Selection",
                link: "/test-series",
                steps: [
                    "Prelims: Reasoning, Quant, English",
                    "Mains: Reasoning, Quant, English, GA, Computer",
                ],
                vacancies: "~6,000+",
                salary: "₹29,000 – ₹51,490",
            },
            {
                name: "SBI PO",
                fullName: "Probationary Officer",
                body: "State Bank of India",
                link: "/test-series",
                popular: true,
                steps: [
                    "Prelims: Reasoning, Quant, English",
                    "Mains: Data Analysis, Reasoning, English, GA",
                    "Group Exercise + Interview",
                ],
                vacancies: "~2,000+",
                salary: "₹41,960 – ₹63,840",
            },
            {
                name: "SBI Clerk",
                fullName: "Junior Associates",
                body: "State Bank of India",
                link: "/test-series",
                steps: [
                    "Prelims: Reasoning, Quant, English",
                    "Mains: General/Financial, General English, Quant, Reasoning",
                ],
                vacancies: "~8,000+",
                salary: "₹26,000 – ₹41,000",
            },
            {
                name: "RBI Grade B",
                fullName: "Grade B Officer",
                body: "Reserve Bank of India",
                link: "/test-series",
                steps: [
                    "Phase I: Objective (Economic, English, Quant, Reasoning)",
                    "Phase II: Economic/Finance, English, Finance & Management",
                    "Interview",
                ],
                vacancies: "~300+",
                salary: "₹55,000 – ₹90,000",
            },
            {
                name: "LIC AAO",
                fullName: "Assistant Administrative Officer",
                body: "Life Insurance Corporation of India",
                link: "/test-series",
                steps: [
                    "Prelims: Reasoning, Quant, English",
                    "Mains: Reasoning, Quant, GK, Computer, Insurance",
                    "Interview",
                ],
                vacancies: "~500+",
                salary: "₹53,000 – ₹75,000",
            },
        ],
    },
    {
        category: "Railway Exams (RRB)",
        icon: "TruckIcon",
        color: "purple",
        bgColor: "bg-purple-50",
        borderColor: "border-purple-200",
        headerBg: "bg-purple-700",
        exams: [
            {
                name: "RRB NTPC",
                fullName: "Non-Technical Popular Categories",
                body: "Railway Recruitment Board",
                link: "/test-series",
                popular: true,
                steps: [
                    "CBT 1: Maths, GI & Reasoning, GA",
                    "CBT 2: Maths, GI & Reasoning, GA (Advanced)",
                    "Typing Test / Skill Test (as applicable)",
                ],
                vacancies: "~35,000+",
                salary: "₹19,900 – ₹92,300",
            },
            {
                name: "RRB Group D",
                fullName: "Level 1 Posts (Track Maintainer etc.)",
                body: "Railway Recruitment Board",
                link: "/test-series",
                steps: [
                    "Computer Based Test (CBT): Maths, GI, GA, Science",
                    "Physical Efficiency Test (PET)",
                    "Document Verification",
                ],
                vacancies: "~1,03,769+",
                salary: "₹18,000 – ₹56,900",
            },
            {
                name: "RRB ALP",
                fullName: "Assistant Loco Pilot",
                body: "Railway Recruitment Board",
                link: "/test-series",
                steps: [
                    "CBT 1: Maths, GI & Reasoning, GA, Science",
                    "CBT 2: Part A (relevant subjects) + Part B (Trade)",
                    "Computer-Based Aptitude Test",
                ],
                vacancies: "~5,696+",
                salary: "₹19,900 – ₹62,200",
            },
            {
                name: "RRB JE",
                fullName: "Junior Engineer",
                body: "Railway Recruitment Board",
                link: "/test-series",
                steps: [
                    "CBT 1: Maths, GI & Reasoning, GA, Physics & Chemistry",
                    "CBT 2: General Awareness, Physics, Computer Basics, Technical",
                    "Document Verification",
                ],
                vacancies: "~7,000+",
                salary: "₹35,400 – ₹1,12,400",
            },
        ],
    },
    {
        category: "Tamil Nadu State Exams (TNPSC)",
        icon: "MapPinIcon",
        color: "orange",
        bgColor: "bg-orange-50",
        borderColor: "border-orange-200",
        headerBg: "bg-orange-600",
        exams: [
            {
                name: "TNPSC Group 1",
                fullName: "Group 1 Services (Deputy Collector etc.)",
                body: "Tamil Nadu Public Service Commission",
                link: "/study-material",
                popular: true,
                steps: [
                    "Preliminary: 200 Questions (GS + Aptitude)",
                    "Mains: 3 Papers (GS I, GS II, Tamil Language)",
                    "Oral Test / Interview (75 marks)",
                ],
                vacancies: "~200+",
                salary: "₹56,100 – ₹2,09,200",
            },
            {
                name: "TNPSC Group 2",
                fullName: "Sub-Inspector of Police, Revenue Inspector etc.",
                body: "Tamil Nadu Public Service Commission",
                link: "/study-material",
                popular: true,
                steps: [
                    "Prelims: GS + Aptitude (Objective)",
                    "Mains: GS Paper + Tamil Language Paper",
                    "Certificate Verification",
                ],
                vacancies: "~2,200+",
                salary: "₹37,200 – ₹1,17,800",
            },
            {
                name: "TNPSC Group 2A",
                fullName: "Junior Assistant, Typist etc. (No Interview)",
                body: "Tamil Nadu Public Service Commission",
                link: "/study-material",
                steps: [
                    "Written: GS + Aptitude (Objective)",
                    "No Interview — Purely Merit-Based",
                    "Certificate Verification",
                ],
                vacancies: "~1,000+",
                salary: "₹20,600 – ₹65,500",
            },
            {
                name: "TNPSC Group 4",
                fullName: "Village Administrative Officer (VAO), Junior Assistant",
                body: "Tamil Nadu Public Service Commission",
                link: "/study-material",
                steps: [
                    "Written: GS + Regional Language (Objective)",
                    "No Interview",
                    "Certificate Verification",
                ],
                vacancies: "~6,000+",
                salary: "₹19,500 – ₹62,000",
            },
            {
                name: "TNPSC CCSE IV",
                fullName: "Combined Civil Services Exam – IV",
                body: "Tamil Nadu Public Service Commission",
                link: "/study-material",
                steps: [
                    "Written Exam: GS + Tamil Language",
                    "No Interview",
                    "Document Verification",
                ],
                vacancies: "~800+",
                salary: "₹19,500 – ₹62,000",
            },
            {
                name: "TN TET",
                fullName: "Teacher Eligibility Test",
                body: "Tamil Nadu Teachers Recruitment Board",
                link: "/study-material",
                steps: [
                    "Paper I: Child Devt, Language I & II, Maths, EVS (Grade 1-5 teachers)",
                    "Paper II: Child Devt, Language I & II, Maths/Science or Social (Grade 6-8 teachers)",
                    "Certificate Verification",
                ],
                vacancies: "~10,000+",
                salary: "₹35,400 – ₹1,12,400",
            },
        ],
    },
    {
        category: "Other State PSC Exams",
        icon: "GlobeAsiaAustraliaIcon",
        color: "red",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
        headerBg: "bg-red-600",
        exams: [
            {
                name: "MPSC Rajyaseva",
                fullName: "Maharashtra State Service Exam",
                body: "Maharashtra Public Service Commission",
                link: "/study-material",
                popular: true,
                steps: [
                    "Prelims: GS Paper I + CSAT",
                    "Mains: 6 Papers (GS I-IV + Marathi + English)",
                    "Interview / Personality Test",
                ],
                vacancies: "~500+",
                salary: "₹41,800 – ₹1,32,300",
            },
            {
                name: "KPSC KAS",
                fullName: "Karnataka Administrative Service",
                body: "Karnataka Public Service Commission",
                link: "/study-material",
                steps: [
                    "Prelims: GS Paper I + CSAT",
                    "Mains: 9 Papers (GS, Kannada, English, Optional)",
                    "Interview",
                ],
                vacancies: "~200+",
                salary: "₹43,100 – ₹1,32,300",
            },
            {
                name: "UPPSC PCS",
                fullName: "UP Provincial Civil Services",
                body: "Uttar Pradesh Public Service Commission",
                link: "/study-material",
                steps: [
                    "Prelims: GS Paper I + GS Paper II (CSAT)",
                    "Mains: 8 Papers (GS I-IV, Hindi, Essay, Optional x2)",
                    "Interview",
                ],
                vacancies: "~400+",
                salary: "₹56,100 – ₹1,32,000",
            },
            {
                name: "RPSC RAS",
                fullName: "Rajasthan Administrative Service",
                body: "Rajasthan Public Service Commission",
                link: "/study-material",
                steps: [
                    "Prelims: GS (Objective)",
                    "Mains: 4 Papers (GS I-III, Hindi)",
                    "Interview",
                ],
                vacancies: "~300+",
                salary: "₹56,100 – ₹2,09,200",
            },
            {
                name: "BPSC PCS",
                fullName: "Bihar Public Service Combined Exam",
                body: "Bihar Public Service Commission",
                link: "/study-material",
                steps: [
                    "Prelims: GS (Objective)",
                    "Mains: 4 Papers (General Hindi, GS I, GS II, Optional)",
                    "Interview",
                ],
                vacancies: "~300+",
                salary: "₹56,100 – ₹1,32,000",
            },
        ],
    },
    {
        category: "Defence & Police Exams",
        icon: "ShieldCheckIcon",
        color: "slate",
        bgColor: "bg-slate-50",
        borderColor: "border-slate-200",
        headerBg: "bg-slate-700",
        exams: [
            {
                name: "CISF / CRPF / BSF Constable",
                fullName: "Central Armed Police Forces",
                body: "Ministry of Home Affairs",
                link: "/test-series",
                steps: [
                    "Written Test: GK, English, Maths, Reasoning",
                    "Physical Standard Test (PST)",
                    "Medical Examination",
                ],
                vacancies: "~20,000+",
                salary: "₹21,700 – ₹69,100",
            },
            {
                name: "Delhi Police Constable",
                fullName: "Constable (Executive) Male/Female",
                body: "Staff Selection Commission",
                link: "/test-series",
                steps: [
                    "CBE: Reasoning, GK/Current Affairs, Maths, Computer",
                    "Physical Endurance Test (PET)",
                    "Medical Examination",
                ],
                vacancies: "~5,000+",
                salary: "₹21,700 – ₹69,100",
            },
            {
                name: "UPSC CAPF",
                fullName: "Central Armed Police Forces AC",
                body: "Union Public Service Commission",
                link: "/test-series",
                steps: [
                    "Written: Paper I (GS, English, Essays) + Paper II (General Studies)",
                    "Physical Standard, Endurance Test",
                    "Interview / Personality Test",
                ],
                vacancies: "~200+",
                salary: "₹56,100 – ₹1,77,500",
            },
        ],
    },
];

const colorMap: Record<string, { badge: string; dot: string; step: string; pill: string }> = {
    blue: {
        badge: "bg-blue-pale text-blue-primary border-blue-200",
        dot: "bg-blue-primary",
        step: "bg-blue-primary text-white",
        pill: "text-blue-primary",
    },
    green: {
        badge: "bg-green-50 text-green-700 border-green-200",
        dot: "bg-green-600",
        step: "bg-green-600 text-white",
        pill: "text-green-700",
    },
    purple: {
        badge: "bg-purple-50 text-purple-700 border-purple-200",
        dot: "bg-purple-600",
        step: "bg-purple-600 text-white",
        pill: "text-purple-700",
    },
    orange: {
        badge: "bg-orange-50 text-orange-700 border-orange-200",
        dot: "bg-orange-500",
        step: "bg-orange-500 text-white",
        pill: "text-orange-700",
    },
    red: {
        badge: "bg-red-50 text-red-700 border-red-200",
        dot: "bg-red-600",
        step: "bg-red-600 text-white",
        pill: "text-red-700",
    },
    slate: {
        badge: "bg-slate-100 text-slate-700 border-slate-200",
        dot: "bg-slate-600",
        step: "bg-slate-600 text-white",
        pill: "text-slate-700",
    },
};

export default function ExamCategoriesSection() {
    const [activeCategory, setActiveCategory] = useState(0);
    const [expandedExam, setExpandedExam] = useState<string | null>(null);

    const current = examData[activeCategory];
    const colors = colorMap[current.color];

    return (
        <section className="py-12 md:py-16 lg:py-20 bg-white" id="exams" aria-labelledby="exams-heading">
            <div className="w-full px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-10 md:mb-14">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-pale text-blue-primary text-xs font-900 uppercase tracking-widest border border-blue-primary/20 mb-4"
                    >
                        <span className="w-2 h-2 rounded-full bg-blue-primary animate-pulse" />
                        All Government Exams
                    </motion.span>
                    <motion.h2
                        id="exams-heading"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-4xl lg:text-5xl font-900 text-navy-dark tracking-tighter leading-[1.1] mb-4"
                    >
                        Prepare for{" "}
                        <span className="gradient-text-blue italic">Every Exam.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto font-500"
                    >
                        From UPSC to TNPSC, SSC to IBPS — complete syllabus coverage, mock tests, and step-by-step guidance for every government exam in India.
                    </motion.p>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap gap-2 md:gap-3 justify-center mb-8 md:mb-10">
                    {examData.map((cat, i) => (
                        <motion.button
                            key={cat.category}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => { setActiveCategory(i); setExpandedExam(null); }}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-800 border transition-all duration-300 ${activeCategory === i
                                    ? `${cat.headerBg} text-white border-transparent shadow-lg`
                                    : "bg-white text-navy-dark border-slate-200 hover:border-blue-primary/30 hover:bg-blue-pale/30"
                                }`}
                        >
                            <Icon name={cat.icon} size={16} />
                            <span className="hidden sm:inline">{cat.category}</span>
                            <span className="sm:hidden">{cat.category.split(" ")[0]}</span>
                        </motion.button>
                    ))}
                </div>

                {/* Exam Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.35 }}
                    >
                        {/* Category header bar */}
                        <div className={`flex items-center gap-3 px-5 py-3.5 rounded-xl mb-4 ${current.headerBg}`}>
                            <Icon name={current.icon} size={20} className="text-white" />
                            <span className="text-white font-900 text-base tracking-wide">{current.category}</span>
                            <span className="ml-auto text-white/70 text-xs font-700">{current.exams.length} Exams</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
                            {current.exams.map((exam, i) => (
                                <motion.div
                                    key={exam.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`relative bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden cursor-pointer group ${expandedExam === exam.name
                                            ? `${current.borderColor} shadow-premium`
                                            : "border-slate-100 hover:border-blue-primary/30 hover:shadow-md"
                                        }`}
                                    onClick={() => setExpandedExam(expandedExam === exam.name ? null : exam.name)}
                                >
                                    {/* Card Header */}
                                    <div className={`p-5 ${current.bgColor}`}>
                                        <div className="flex items-start justify-between gap-3 mb-1">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`w-2 h-2 rounded-full ${colors.dot}`} />
                                                    <h3 className="text-base font-900 text-navy-dark leading-tight">{exam.name}</h3>
                                                    {exam.popular && (
                                                        <span className="px-2 py-0.5 bg-blue-primary text-white text-[9px] font-900 rounded uppercase tracking-wider">
                                                            Popular
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-500 font-600 pl-4">{exam.fullName}</p>
                                            </div>
                                            <Icon
                                                name={expandedExam === exam.name ? "ChevronUpIcon" : "ChevronDownIcon"}
                                                size={16}
                                                className={`${colors.pill} shrink-0 mt-1 transition-transform duration-300`}
                                            />
                                        </div>
                                        <p className="text-[10px] font-700 text-slate-400 uppercase tracking-widest pl-4">By {exam.body}</p>
                                    </div>

                                    {/* Quick info row */}
                                    <div className="flex gap-4 px-5 py-3 border-b border-slate-100">
                                        <div>
                                            <p className="text-[9px] uppercase font-900 tracking-wider text-slate-400">Vacancies</p>
                                            <p className="text-sm font-900 text-navy-dark">{exam.vacancies ?? "Varies"}</p>
                                        </div>
                                        {exam.salary && (
                                            <div className="border-l border-slate-100 pl-4">
                                                <p className="text-[9px] uppercase font-900 tracking-wider text-slate-400">Pay Scale</p>
                                                <p className="text-sm font-900 text-navy-dark">{exam.salary}</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Expanded Steps */}
                                    <AnimatePresence>
                                        {expandedExam === exam.name && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-5 py-4">
                                                    <p className="text-[10px] font-900 uppercase tracking-widest text-slate-400 mb-3">
                                                        📋 Selection Process (Step-by-Step)
                                                    </p>
                                                    <div className="space-y-2.5">
                                                        {exam.steps.map((step, si) => (
                                                            <div key={si} className="flex items-start gap-3">
                                                                <span className={`w-6 h-6 rounded-full ${colors.step} text-[11px] font-900 flex items-center justify-center shrink-0 mt-0.5`}>
                                                                    {si + 1}
                                                                </span>
                                                                <p className="text-sm text-slate-600 font-600 leading-snug">{step}</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                    <Link
                                                        href={exam.link}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className={`mt-4 inline-flex items-center gap-2 text-sm font-900 ${colors.pill} hover:underline`}
                                                    >
                                                        Start Preparation <Icon name="ArrowRightIcon" size={14} />
                                                    </Link>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Bottom hint */}
                <div className="text-center mt-8 text-sm text-slate-400 font-600">
                    <Icon name="InformationCircleIcon" size={14} className="inline mr-1 text-blue-primary" />
                    Click any exam card to see the full step-by-step selection process
                </div>
            </div>
        </section>
    );
}
