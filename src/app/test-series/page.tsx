"use client";

import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/ui/AppIcon";
import AppImage from "@/components/ui/AppImage";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import TestCard, { TestData } from "./components/TestCard";

/* ─────────────── DATA ─────────────────────────────────── */

const tabs = [
    { id: "all", label: "All Tests", count: 9 },
    { id: "prelims", label: "Prelims", count: 4 },
    { id: "mains", label: "Mains GS", count: 3 },
    { id: "optional", label: "Optional", count: 2 },
];

const difficultyFilters = ["All Levels", "Foundation", "Intermediate", "Advanced"];

const allTests: TestData[] = [
    {
        id: "prelims-gs-full-1", title: "Prelims Mock #01 — GS Full Test",
        subtitle: "Constitutional Framework & Medieval India. Includes 2025 Current Affairs.",
        category: "prelims", difficulty: "Intermediate",
        questions: 100, duration: 120, attempts: 18420, avgScore: 112, maxScore: 200,
        isFree: true, subjects: ["History", "Polity", "Geography", "Economics"],
        userAttempted: true, userScore: 124, userRank: 1247,
    },
    {
        id: "prelims-gs-full-2", title: "Prelims Mock #02 — GS Full Test",
        subtitle: "Ecology, Climate Change & Macro-economic indicators. Advanced elimination practice.",
        category: "prelims", difficulty: "Advanced",
        questions: 100, duration: 120, attempts: 14830, avgScore: 98, maxScore: 200,
        isNew: true, subjects: ["Environment", "Economy", "Current Affairs"],
        scheduledAt: "2026-02-22T10:00:00+05:30",
    },
    {
        id: "prelims-polity", title: "Prelims Mock #03 — Polity Sectional",
        subtitle: "Fundamental Rights, DPSP & Judicial Review. Deep dive into Constitutional Law.",
        category: "prelims", difficulty: "Foundation",
        questions: 50, duration: 60, attempts: 24100, avgScore: 34, maxScore: 50,
        isFree: true, subjects: ["Indian Polity", "Constitutional Law"],
    },
    {
        id: "prelims-csat", title: "Prelims Mock #04 — CSAT Paper II",
        subtitle: "Logical Reasoning & Reading Comprehension. Accuracy building for Qualifying paper.",
        category: "prelims", difficulty: "Intermediate",
        questions: 80, duration: 120, attempts: 12500, avgScore: 110, maxScore: 200,
        subjects: ["Comprehension", "Logical Reasoning", "Aptitude"],
    },
    {
        id: "mains-gs1", title: "Mains Mock #01 — GS Paper I",
        subtitle: "Post-Independence History & Society. Evaluate structural answer writing skills.",
        category: "mains", difficulty: "Advanced",
        questions: 20, duration: 180, attempts: 8900, avgScore: 145, maxScore: 250,
        isNew: true, subjects: ["Indian Heritage", "Modern History", "Society"],
    },
    {
        id: "mains-gs2", title: "Mains Mock #02 — GS Paper II",
        subtitle: "Statutory Bodies & Global Relations. Analytical approach to Governance topics.",
        category: "mains", difficulty: "Advanced",
        questions: 20, duration: 180, attempts: 7200, avgScore: 138, maxScore: 250,
        subjects: ["Governance", "Polity", "International Relations"],
    },
    {
        id: "mains-essay", title: "Mains Mock #03 — Essay Writing",
        subtitle: "Philosophical themes & Ethics in Public Life. Mastery over flow and coherence.",
        category: "mains", difficulty: "Advanced",
        questions: 2, duration: 180, attempts: 5600, avgScore: 110, maxScore: 250,
        subjects: ["Essay Writing", "Critical Thinking"],
    },
    {
        id: "optional-sociology", title: "Optional Mock #01 — Sociology I",
        subtitle: "Structural Functionalism & Conflict Theory. Specialized academic writing practice.",
        category: "optional", difficulty: "Intermediate",
        questions: 8, duration: 180, attempts: 3400, avgScore: 145, maxScore: 250,
        subjects: ["Sociology", "Social Theory"],
    },
    {
        id: "optional-history", title: "Optional Mock #02 — History I",
        subtitle: "Indus Valley to Mahajanapadas. Map-based analysis and archaeology evidence.",
        category: "optional", difficulty: "Advanced",
        questions: 8, duration: 180, attempts: 4100, avgScore: 140, maxScore: 250,
        subjects: ["Ancient India", "Medieval India"],
    },
];

const toppers = [
    { name: "Arjun Mehta", batch: "GS Foundation 2024", score: 192, streak: 28, badge: "🥇", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun" },
    { name: "Sneha Iyer", batch: "Mains Batch 2024", score: 188, streak: 22, badge: "🥈", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha" },
    { name: "Rohan Gupta", batch: "Prelims Intensive", score: 185, streak: 19, badge: "🥉", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan" },
];

/* ─────────────── PAGE ─────────────────────────────────── */

export default function TestSeriesPage() {
    const [activeTab, setActiveTab] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [difficulty, setDifficulty] = useState("All Levels");

    const filtered = allTests.filter((t) => {
        const matchTab = activeTab === "all" || t.category === activeTab;
        const matchSearch = !searchQuery ||
            t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
            t.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchLevel = difficulty === "All Levels" || t.difficulty === difficulty;
        return matchTab && matchSearch && matchLevel;
    });

    return (
        <div className="bg-slate-50 min-h-screen flex flex-col">
            <Header />

            {/* Push below fixed header: h-20 on mobile, h-24 on md+ */}
            <div className="flex-1 pt-20 md:pt-24">

                {/* ════════════════════════════════════════════
            STICKY FILTER BAR
            top-20 / top-24 matches fixed Header height
        ════════════════════════════════════════════ */}
                <div className="sticky top-20 md:top-24 z-30 bg-white border-b border-slate-200 shadow-sm">
                    <div className="w-full px-4 sm:px-6 lg:px-8">

                        {/* Row 1: title + search */}
                        <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-100">
                            <div className="flex items-baseline gap-3">
                                <h1 className="text-xl font-900 text-navy-dark tracking-tight">Test Series</h1>
                                <span className="text-sm text-slate-400 font-500 hidden sm:block">
                                    48 tests · 12,000+ questions · UPSC 2026
                                </span>
                            </div>
                            <div className="relative w-48 md:w-64">
                                <Icon name="MagnifyingGlassIcon" size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="search"
                                    placeholder="Search tests..."
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    className="w-full bg-slate-100 border border-transparent focus:border-teal-primary/40 rounded-lg pl-8 pr-3 py-1.5 text-sm font-500 outline-none transition-all placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        {/* Row 2: tabs + level filters */}
                        <div className="flex items-center justify-between gap-4 py-2 overflow-x-auto no-scrollbar">
                            <div className="flex items-center gap-1">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={cn(
                                            "flex items-center gap-1.5 px-4 py-2 rounded-lg text-base font-700 transition-all whitespace-nowrap",
                                            activeTab === tab.id
                                                ? "bg-teal-primary text-white"
                                                : "text-slate-500 hover:text-navy-dark hover:bg-slate-100"
                                        )}
                                    >
                                        {tab.label}
                                        <span className={cn(
                                            "text-[11px] font-900 px-1.5 py-0.5 rounded-full",
                                            activeTab === tab.id ? "bg-white/25 text-white" : "bg-slate-200 text-slate-500"
                                        )}>
                                            {tab.count}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                                <span className="text-sm font-700 text-slate-400 hidden md:block mr-1">Level:</span>
                                {difficultyFilters.map(d => (
                                    <button
                                        key={d}
                                        onClick={() => setDifficulty(d)}
                                        className={cn(
                                            "text-sm font-700 px-3.5 py-1.5 rounded-lg whitespace-nowrap transition-all",
                                            difficulty === d
                                                ? "bg-navy-dark text-white"
                                                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                                        )}
                                    >
                                        {d}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ════════════════════════════════════════════
            MAIN CONTENT
        ════════════════════════════════════════════ */}
                <main className="w-full px-4 sm:px-6 lg:px-8 py-6">

                    {/* ── DEMO + LEADERBOARD: side by side, aligned tops ── */}
                    <div className="grid lg:grid-cols-5 gap-5 mb-8 items-start">

                        {/* Sample Question — 3 of 5 cols */}
                        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-slate-50/80">
                                <div>
                                    <span className="text-xs font-900 text-teal-primary uppercase tracking-widest">Direct Demo</span>
                                    <h2 className="text-lg font-900 text-navy-dark leading-tight mt-0.5">
                                        Experience the <span className="text-teal-primary italic">Test Interface.</span>
                                    </h2>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <div className="w-2 h-2 rounded-full bg-teal-primary animate-pulse" />
                                    <span className="text-sm font-800 text-slate-400">Q 1 of 100</span>
                                </div>
                            </div>
                            <div className="p-5">
                                <SampleQuestionInline />
                            </div>
                        </div>

                        {/* Leaderboard — 2 of 5 cols */}
                        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-slate-50/80">
                                <div>
                                    <span className="text-xs font-900 text-teal-primary uppercase tracking-widest">Verified Ranking</span>
                                    <h2 className="text-lg font-900 text-navy-dark leading-tight mt-0.5">Active Leaderboard</h2>
                                </div>
                                <span className="flex items-center gap-1.5 px-2.5 py-1 bg-teal-primary/10 rounded-full border border-teal-primary/20">
                                    <span className="w-1.5 h-1.5 rounded-full bg-teal-primary animate-ping" />
                                    <span className="text-[11px] font-900 text-teal-primary">Live</span>
                                </span>
                            </div>

                            <div className="p-4">
                                {/* Topper rows */}
                                <div className="space-y-2 mb-4">
                                    {toppers.map((t, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer">
                                            <div className="relative shrink-0">
                                                <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-white shadow">
                                                    <AppImage src={t.image} alt={t.name} width={44} height={44} />
                                                </div>
                                                <span className="absolute -top-2 -left-2 text-base leading-none">{t.badge}</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-base font-900 text-navy-dark truncate group-hover:text-teal-primary transition-colors">{t.name}</p>
                                                <p className="text-sm text-slate-400 font-600 truncate">{t.batch}</p>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <p className="text-base font-900 text-teal-primary">{t.score}<span className="text-sm text-slate-400 font-500">/200</span></p>
                                                <p className="text-sm text-amber-600 font-800">🔥 {t.streak}d</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Your standing */}
                                <div className="bg-navy-dark rounded-xl p-4">
                                    <p className="text-xs font-900 text-teal-primary uppercase tracking-widest mb-3">Your Dynamic Standing</p>
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <p className="text-xs text-slate-500 uppercase font-700 mb-1">Global Percentile</p>
                                            <p className="text-3xl font-900 text-white leading-none">84.2<span className="text-base text-teal-primary">%</span></p>
                                        </div>
                                        <div className="w-px h-12 bg-white/10" />
                                        <div className="text-right">
                                            <p className="text-xs text-slate-500 uppercase font-700 mb-1">Mock Rank</p>
                                            <p className="text-3xl font-900 text-white leading-none">#14,204</p>
                                        </div>
                                    </div>
                                    <button className="w-full bg-teal-primary hover:bg-teal-600 text-white text-sm font-900 uppercase tracking-widest py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                                        Improve Performance
                                        <Icon name="ArrowTrendingUpIcon" size={14} />
                                    </button>
                                </div>

                                <div className="flex items-center justify-center gap-2 mt-4 pt-3 border-t border-slate-100">
                                    <Icon name="ArrowPathIcon" size={12} className="text-slate-400" />
                                    <span className="text-sm font-700 text-slate-400">Resets every Sunday · 00:00 IST</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── MODULES SECTION HEADER ── */}
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-2xl font-900 text-navy-dark tracking-tight">
                                Available <span className="text-teal-primary">Modules.</span>
                            </h2>
                            <p className="text-base text-slate-400 font-500 mt-0.5">
                                {filtered.length} result{filtered.length !== 1 ? "s" : ""} · Curated by subject experts for UPSC 2026
                            </p>
                        </div>
                        {(activeTab !== "all" || difficulty !== "All Levels" || searchQuery) && (
                            <button
                                onClick={() => { setActiveTab("all"); setDifficulty("All Levels"); setSearchQuery(""); }}
                                className="text-sm font-800 text-teal-primary hover:underline"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>

                    {/* ── TEST CARDS GRID ── */}
                    {filtered.length === 0 ? (
                        <div className="py-16 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200 text-center">
                            <span className="text-5xl mb-4">🔍</span>
                            <p className="font-800 text-navy-dark text-lg mb-1">No tests found</p>
                            <p className="text-slate-400 text-sm">Try adjusting your search or filters</p>
                        </div>
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filtered.map((test, i) => (
                                <motion.div
                                    key={test.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.2, delay: i * 0.04 }}
                                    className="h-full"
                                >
                                    <TestCard test={test} />
                                </motion.div>
                            ))}
                        </div>
                    )}
                </main>
            </div>

            <Footer />
        </div>
    );
}

/* ─────────────── INLINE SAMPLE QUESTION ──────────────── */

function SampleQuestionInline() {
    const [selected, setSelected] = React.useState<string | null>(null);
    const [revealed, setRevealed] = React.useState(false);

    const options = [
        { id: "a", text: "1 and 2 only" },
        { id: "b", text: "2 and 3 only" },
        { id: "c", text: "1 and 3 only" },
        { id: "d", text: "1, 2 and 3" },
    ];
    const correct = "d";
    const explanation =
        "All three statements are correct. PMJDY ensures universal banking access, no-minimum-balance accounts, and insurance coverage (₹2L accidental + ₹30K life) for eligible holders.";

    return (
        <div>
            {/* Meta badges */}
            <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-navy-dark text-white text-sm font-900 rounded-lg uppercase tracking-widest">Q 01</span>
                <span className="px-3 py-1 bg-teal-primary/10 text-teal-primary text-sm font-900 rounded-lg uppercase tracking-widest">Economics &amp; Social Development</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-500 text-sm font-900 rounded-lg uppercase tracking-widest">Standard UPSC</span>
            </div>

            {/* Question stem */}
            <p className="text-lg font-800 text-navy-dark leading-relaxed mb-4">
                With reference to the &apos;Pradhan Mantri Jan Dhan Yojana&apos; (PMJDY), consider the following statements:
            </p>

            {/* Sub-statements */}
            <div className="space-y-2 mb-5">
                {[
                    "It provides universal access to banking facilities with at least one basic banking account for every unbanked adult.",
                    "There is no requirement of maintaining any minimum balance in PMJDY accounts.",
                    "The scheme offers an accidental insurance cover of ₹2 lakh and a life cover of ₹30,000 to eligible account holders.",
                ].map((line, i) => (
                    <div key={i} className="flex gap-3 text-base text-slate-600 pl-3 border-l-2 border-teal-primary/30 py-1.5 bg-slate-50/50 rounded-r-lg">
                        <span className="font-900 text-teal-primary shrink-0">{i + 1}.</span>
                        <span className="font-500 leading-relaxed">{line}</span>
                    </div>
                ))}
            </div>

            {/* Answer options */}
            <div className="grid grid-cols-2 gap-2.5 mb-5">
                {options.map(opt => {
                    const isSel = selected === opt.id;
                    const isCorr = opt.id === correct;
                    let cls = "border border-slate-200 bg-white text-navy-dark hover:border-teal-primary/50 hover:bg-teal-primary/5";
                    if (revealed) {
                        if (isCorr) cls = "border-2 border-teal-primary bg-teal-primary/10 text-teal-primary";
                        else if (isSel) cls = "border-2 border-red-300 bg-red-50 text-red-500";
                        else cls = "border border-slate-100 bg-slate-50 text-slate-300 pointer-events-none opacity-50";
                    } else if (isSel) cls = "border-2 border-navy-dark bg-navy-dark text-white";

                    return (
                        <button
                            key={opt.id}
                            disabled={revealed}
                            onClick={() => setSelected(opt.id)}
                            className={cn("flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-700 text-left transition-all duration-200", cls)}
                        >
                            <span className={cn(
                                "shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-900 border-2 transition-all",
                                revealed && isCorr ? "border-teal-primary bg-teal-primary text-white"
                                    : revealed && isSel ? "border-red-400 bg-red-400 text-white"
                                        : isSel ? "border-white bg-white text-navy-dark"
                                            : "border-slate-200 text-slate-400"
                            )}>
                                {revealed && isCorr ? "✓" : revealed && isSel ? "✗" : opt.id.toUpperCase()}
                            </span>
                            {opt.text}
                        </button>
                    );
                })}
            </div>

            {/* Action row */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                {!revealed ? (
                    <button
                        disabled={!selected}
                        onClick={() => setRevealed(true)}
                        className={cn(
                            "px-6 py-2.5 bg-teal-primary text-white text-sm font-900 rounded-xl uppercase tracking-wide transition-all",
                            !selected ? "opacity-40 cursor-not-allowed" : "hover:bg-teal-600 hover:shadow-lg"
                        )}
                    >
                        Validate Logic
                    </button>
                ) : (
                    <button
                        onClick={() => { setSelected(null); setRevealed(false); }}
                        className="px-6 py-2.5 border-2 border-navy-dark text-navy-dark text-sm font-900 rounded-xl uppercase tracking-wide hover:bg-navy-dark hover:text-white transition-all"
                    >
                        Try Next Case
                    </button>
                )}
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-teal-primary animate-pulse" />
                    <span className="text-xs text-slate-400 font-600 uppercase tracking-wider">
                        {!revealed ? "Evaluation engine active" : "Breakdown available below"}
                    </span>
                </div>
            </div>

            {/* Explanation reveal */}
            {revealed && (
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-5 bg-navy-dark rounded-2xl"
                >
                    <div className="flex items-center gap-2.5 mb-3">
                        <div className="w-8 h-8 rounded-xl bg-teal-primary/20 flex items-center justify-center">
                            <Icon name="LightBulbIcon" size={16} className="text-teal-primary" />
                        </div>
                        <div>
                            <p className="text-[10px] font-900 text-teal-primary uppercase tracking-widest">UPSC Assessment Log</p>
                            <p className="text-sm font-800 text-white">Solution Analysis</p>
                        </div>
                    </div>
                    <p className="text-slate-300 text-base leading-relaxed font-500">{explanation}</p>
                    <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/10">
                        {["GS Paper III", "Economic Growth", "Inclusive Growth"].map(tag => (
                            <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-800 text-teal-primary uppercase">{tag}</span>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
