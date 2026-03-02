"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, animate, useMotionValue, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

function NumberTicker({ value, className }: { value: string | number, className?: string }) {
    const numericValue = typeof value === 'string' ? parseInt(value.replace(/[%+]/g, '')) || 0 : value;
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));

    useEffect(() => {
        const controls = animate(count, numericValue, { duration: 1.5, ease: "easeOut" });
        return controls.stop;
    }, [numericValue, count]);

    return (
        <span className={className}>
            <motion.span>{rounded}</motion.span>
            {typeof value === 'string' && value.includes('%') && '%'}
            {typeof value === 'string' && value.includes('+') && '+'}
        </span>
    );
}
import Icon from "@/components/ui/AppIcon";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const navItems = [
    { id: "affairs", label: "Affairs Pulse", icon: "NewspaperIcon" },
    { id: "ai", label: "AI Tutor Chat", icon: "ChatBubbleBottomCenterTextIcon" },
    { id: "ai_scanner", label: "AI Scanner", icon: "QrCodeIcon" },
    { id: "mains", label: "Mains Answer Bank", icon: "DocumentTextIcon" },
    { id: "mock", label: "Full Mock Test", icon: "ClipboardDocumentCheckIcon" },
    { id: "notes", label: "Smart Notes", icon: "PencilSquareIcon" },
];

function ArenaSimulation({ test, onClose }: { test: any, onClose: () => void }) {
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [currentStep, setCurrentStep] = useState(1);
    const [reviewedSteps, setReviewedSteps] = useState<Set<number>>(new Set());
    const [attemptedSteps, setAttemptedSteps] = useState<Set<number>>(new Set());
    const [isFinished, setIsFinished] = useState(false);

    const toggleReview = () => {
        const newReviewed = new Set(reviewedSteps);
        if (newReviewed.has(currentStep)) {
            newReviewed.delete(currentStep);
        } else {
            newReviewed.add(currentStep);
        }
        setReviewedSteps(newReviewed);
    };

    const handleNext = () => {
        if (selectedOption !== null) {
            setAttemptedSteps(new Set([...attemptedSteps, currentStep]));
            setSelectedOption(null);
            setCurrentStep(prev => prev + 1);
        } else {
            alert("SELECT INTELLIGENCE NODE BEFORE PROCEEDING");
        }
    };

    if (isFinished) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 z-[200] bg-navy-dark/95 backdrop-blur-3xl flex items-center justify-center p-10 font-sans"
            >
                <div className="w-full max-w-xl bg-white rounded-[3rem] p-12 text-center space-y-8 shadow-4xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-primary via-blue-bright to-blue-primary" />

                    <div className="w-24 h-24 rounded-3xl bg-blue-50 text-blue-primary mx-auto flex items-center justify-center shadow-xl">
                        <Icon name="CheckBadgeIcon" size={48} />
                    </div>

                    <div>
                        <h2 className="text-4xl font-[1000] text-navy-dark uppercase tracking-tighter italic">Mission Accomplished</h2>
                        <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.4em] mt-3">Intelligence Sync Successful</p>
                    </div>

                    <div className="grid grid-cols-2 gap-6 py-6 border-y border-slate-100">
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Attempted Nodes</p>
                            <p className="text-3xl font-[1000] text-navy-dark">{attemptedSteps.size}/25</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Reviewed Nodes</p>
                            <p className="text-3xl font-[1000] text-amber-500">{reviewedSteps.size}</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <button
                            onClick={onClose}
                            className="w-full py-5 bg-navy-dark text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:bg-black transition-all"
                        >
                            Confirm & Synchronize
                        </button>
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#f8fafc] flex flex-col font-sans text-navy-dark"
        >
            {/* ─── TACTICAL HUD HEADER ─── */}
            <header className="h-16 border-b border-slate-200/50 bg-white flex items-center justify-between px-8 relative z-20">
                <div className="flex items-center gap-6">
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-navy-dark hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all"
                    >
                        <Icon name="XMarkIcon" size={18} />
                    </button>
                    <div className="h-8 w-px bg-slate-200" />
                    <div>
                        <h2 className="text-sm font-[1000] text-navy-dark tracking-widest leading-none uppercase italic">Simulation: {test.type}</h2>
                        <p className="text-[8px] font-black text-blue-primary uppercase tracking-[0.3em] mt-1.5 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-primary animate-pulse" /> GRID SECTOR ID: {test.id}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-10">
                    <div className="text-right">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Mission Clock</p>
                        <div className="flex items-center gap-2 text-xl font-[1000] text-navy-dark tracking-tighter tabular-nums">
                            <Icon name="ClockIcon" size={16} className="text-blue-primary" />
                            1:59:58
                        </div>
                    </div>
                    <button
                        onClick={() => setIsFinished(true)}
                        className="px-6 py-3 bg-navy-dark text-white rounded-xl font-black text-[9px] uppercase tracking-[0.2em] shadow-lg hover:bg-black transition-all"
                    >
                        Terminate & Sync
                    </button>
                </div>
            </header>

            {/* ─── ARENA MAIN GRID ─── */}
            <div className="flex-1 flex overflow-hidden">
                {/* Tactical Sidebar - Question Palette */}
                <aside className="w-72 border-r border-slate-200/50 bg-white p-8 flex flex-col z-10">
                    <div className="mb-8">
                        <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">Question Matrix</h3>
                        <div className="grid grid-cols-5 gap-2">
                            {Array.from({ length: 25 }).map((_, i) => {
                                const stepNum = i + 1;
                                const isCurrent = currentStep === stepNum;
                                const isReviewed = reviewedSteps.has(stepNum);
                                const isAttempted = attemptedSteps.has(stepNum);

                                return (
                                    <div
                                        key={i}
                                        onClick={() => setCurrentStep(stepNum)}
                                        className={cn(
                                            "aspect-square rounded-lg flex items-center justify-center text-[10px] font-black border transition-all cursor-pointer",
                                            isCurrent ? "bg-blue-primary border-blue-primary text-white shadow-lg shadow-blue-primary/20 scale-110 z-10" :
                                                isReviewed ? "bg-amber-100 border-amber-300 text-amber-700 shadow-sm" :
                                                    isAttempted ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                                                        "bg-slate-50 border-slate-200 text-slate-400 hover:border-blue-primary/30"
                                        )}
                                    >
                                        {String(stepNum).padStart(2, '0')}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-auto space-y-4">
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-3">
                            <h4 className="text-[8px] font-black text-blue-primary uppercase tracking-widest">System Integrity</h4>
                            <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                                <motion.div animate={{ width: ['40%', '80%', '60%'] }} transition={{ duration: 10, repeat: Infinity }} className="h-full bg-blue-primary" />
                            </div>
                            <p className="text-[8px] font-black text-slate-400 uppercase text-center italic">Biometric Feed Active</p>
                        </div>
                    </div>
                </aside>

                {/* Question Node Viewport */}
                <main className="flex-1 flex flex-col items-center justify-center p-12 relative overflow-y-auto custom-scrollbar">
                    <div className="w-full max-w-2xl relative z-10">
                        <motion.div
                            key={currentStep}
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="bg-white border border-slate-200/50 rounded-[2rem] p-8 md:p-10 shadow-2xl relative"
                        >
                            {reviewedSteps.has(currentStep) && (
                                <div className="absolute top-6 right-8 flex items-center gap-2 px-3 py-1 bg-amber-50 rounded-full border border-amber-200">
                                    <Icon name="BookmarkIcon" size={10} className="text-amber-500" />
                                    <span className="text-[8px] font-black text-amber-600 uppercase tracking-widest">MARK REVIEW ACTIVE</span>
                                </div>
                            )}

                            <span className="px-3 py-1 bg-blue-50 text-blue-primary rounded-full text-[9px] font-black uppercase tracking-widest border border-blue-100 mb-8 inline-block">NODE {String(currentStep).padStart(2, '0')}: Strategic Intel</span>
                            <h3 className="text-2xl font-[1000] text-navy-dark tracking-tight leading-tight mb-10">
                                {currentStep === 1
                                    ? 'Which of the following best describes the "Twin Deficit" problem in the context of India\'s current economic scenario?'
                                    : `Initializing Intelligence Node #${currentStep}... Loading tactical query simulation.`}
                            </h3>

                            <div className="space-y-3">
                                {[
                                    "High fiscal deficit paired with high current account deficit.",
                                    "Inflation exceeding GDP growth for three consecutive quarters.",
                                    "Mismatch between direct and indirect tax revenue collection.",
                                    "Excessive dependence on foreign direct investment for infrastructure."
                                ].map((opt, i) => (
                                    <button
                                        key={opt}
                                        onClick={() => setSelectedOption(i)}
                                        className={cn(
                                            "w-full text-left p-4 rounded-2xl border transition-all group flex items-center gap-5",
                                            selectedOption === i
                                                ? "bg-blue-primary border-blue-primary shadow-lg shadow-blue-primary/20"
                                                : "bg-white border-slate-100 hover:bg-blue-50 hover:border-blue-primary/30"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black transition-all shrink-0",
                                            selectedOption === i
                                                ? "bg-white text-blue-primary"
                                                : "bg-slate-50 text-slate-400 group-hover:bg-blue-primary group-hover:text-white"
                                        )}>
                                            {String.fromCharCode(65 + i)}
                                        </div>
                                        <span className={cn(
                                            "text-base font-bold transition-colors",
                                            selectedOption === i ? "text-white" : "text-slate-600 group-hover:text-navy-dark"
                                        )}>{opt}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>

                        <div className="flex items-center justify-between mt-10 px-4">
                            <button
                                onClick={() => currentStep > 1 && setCurrentStep(prev => prev - 1)}
                                className="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest hover:text-navy-dark transition-colors disabled:opacity-30"
                                disabled={currentStep === 1}
                            >
                                <Icon name="ArrowLeftIcon" size={14} /> Previous Sector
                            </button>
                            <div className="flex gap-4">
                                <button
                                    onClick={toggleReview}
                                    className={cn(
                                        "px-6 py-3 border rounded-xl text-[9px] font-black uppercase tracking-[0.1em] transition-all flex items-center gap-2",
                                        reviewedSteps.has(currentStep)
                                            ? "bg-amber-500 border-amber-600 text-white shadow-lg"
                                            : "bg-white border-slate-200 text-navy-dark hover:bg-slate-50"
                                    )}
                                >
                                    <Icon name="BookmarkIcon" size={12} />
                                    {reviewedSteps.has(currentStep) ? "REVIEW ACTIVE" : "MARK FOR REVIEW"}
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="px-8 py-3 bg-navy-dark text-white rounded-xl text-[9px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-black transition-all"
                                >
                                    Next Intelligence Node
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </motion.div>
    );
}

export default function LearnDashboard() {
    const { user } = useAuth();
    const { id } = useParams();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("affairs");
    const [isMounted, setIsMounted] = useState(false);
    const [showArena, setShowArena] = useState(false);
    const [selectedTest, setSelectedTest] = useState<any>(null);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    if (showArena && selectedTest) {
        return <ArenaSimulation test={selectedTest} onClose={() => setShowArena(false)} />;
    }

    return (
        <div className="flex h-screen bg-[#f8fafc] text-navy-dark overflow-hidden font-sans selection:bg-blue-primary/10">
            {/* ─── SLEEK NAVY-THEMED SIDEBAR ─── */}
            <aside className="w-72 bg-white border-r border-slate-200/50 flex flex-col relative z-20 shadow-sm">
                <div className="p-6 flex flex-col h-full uppercase tracking-tight">
                    {/* Brand Header - Matches PremiumHeader Style */}
                    <div
                        className="flex items-center gap-3 mb-10 group cursor-pointer"
                        onClick={() => router.push('/homepage')}
                    >
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center shadow-xl shadow-blue-primary/30 group-hover:scale-110 transition-transform">
                            <Icon name="AcademicCapIcon" size={22} className="text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-[1000] text-navy-dark leading-none tracking-tighter">Kalam <span className="text-blue-primary">HUB</span></h2>
                            <p className="text-[9px] font-900 text-slate-400 uppercase tracking-widest mt-1">Strategic Portal</p>
                        </div>
                    </div>

                    {/* Navigation - Consistent AI-Blue Theme */}
                    <nav className="flex-1 space-y-1.5 overflow-y-auto no-scrollbar relative">
                        {navItems.map((item, i) => (
                            <motion.button
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => setActiveTab(item.id)}
                                className={cn(
                                    "w-full relative flex items-center gap-3.5 p-3.5 rounded-xl transition-all duration-500 group overflow-hidden",
                                    activeTab === item.id
                                        ? "text-white"
                                        : "hover:bg-slate-50 text-slate-500 hover:text-navy-dark"
                                )}
                            >
                                {activeTab === item.id && (
                                    <motion.div
                                        layoutId="active-pill"
                                        className="absolute inset-0 bg-navy-dark shadow-xl shadow-navy-dark/20 z-0"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}

                                <Icon
                                    name={item.icon}
                                    size={18}
                                    className={cn("relative z-10 transition-colors duration-500", activeTab === item.id ? "text-blue-bright" : "group-hover:text-blue-primary")}
                                />
                                <span className="relative z-10 font-black text-xs uppercase tracking-widest leading-none transition-colors duration-500">{item.label}</span>

                                {activeTab === item.id && (
                                    <motion.div
                                        layoutId="sidebar-dot"
                                        className="absolute right-3 w-1.5 h-1.5 rounded-full bg-blue-bright shadow-[0_0_8px_#38bdf8] z-10"
                                    />
                                )}
                            </motion.button>
                        ))}
                    </nav>

                    {/* Footer Progress - Matching Palette */}
                    <div className="mt-auto pt-6 border-t border-slate-100">
                        <div className="bg-navy-dark p-5 rounded-2xl space-y-3 shadow-lg">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Global Rank</span>
                                <span className="text-sm font-black text-blue-bright">#1,204</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden shadow-inner">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "68%" }}
                                    className="h-full bg-blue-primary rounded-full shadow-[0_0_10px_rgba(26,115,232,0.5)]"
                                />
                            </div>
                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-center">Elite Aspirant Node</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* ─── MAIN CONTENT ─── */}
            <main className="flex-1 flex flex-col relative bg-[#f1f5f9]/30">
                {/* Refined Header */}
                <header className="h-16 bg-white border-b border-slate-200/50 flex items-center justify-between px-8 relative z-10">
                    <div className="flex items-center gap-4">
                        <Icon name="CommandLineIcon" size={18} className="text-blue-primary" />
                        <span className="text-xs font-black text-navy-dark uppercase tracking-[0.3em]">Session Node <span className="text-slate-200 mx-2">|</span> <span className="text-blue-primary">Mission UPSC</span></span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-full border border-blue-100">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-primary animate-pulse" />
                            <span className="text-[9px] font-black text-blue-primary uppercase tracking-widest">Neural Link Sync</span>
                        </div>
                        <Link href="/profile" className="flex items-center gap-3 cursor-pointer group pl-6 border-l border-slate-100">
                            <div className="text-right">
                                <p className="text-xs font-[1000] text-navy-dark leading-none uppercase">{user?.name?.split(" ")[0] || "ASPIRANT"}</p>
                                <p className="text-[9px] font-[1000] text-blue-primary mt-0.5 uppercase tracking-widest leading-none">ELITE NODE</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-all">
                                <Icon name="UserIcon" size={20} />
                            </div>
                        </Link>
                    </div>
                </header>

                {/* Content Viewport - Consistently Centered Card Like AI Tutor */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar flex flex-col items-center relative">
                    {/* HUD Scanning Sweep Overlay */}
                    <motion.div
                        initial={{ y: "-100%" }}
                        animate={{ y: "200%" }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-x-0 h-[200px] bg-gradient-to-b from-transparent via-blue-primary/[0.03] to-transparent pointer-events-none z-0"
                    />

                    <div className="w-full max-w-5xl flex-1 flex flex-col relative z-10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="flex-1 flex flex-col"
                            >
                                {activeTab === "affairs" && <AffairsPulseView />}
                                {activeTab === "ai" && <AIChatView />}
                                {activeTab === "ai_scanner" && <AIScannerView />}
                                {activeTab === "mains" && <MainsBankView />}
                                {activeTab === "mock" && <MockTestView onEnterArena={(test) => {
                                    setSelectedTest(test);
                                    setShowArena(true);
                                }} />}
                                {activeTab === "notes" && <NotesView />}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
}

/* ─── Standardized Sub-Views with AI-Chat Palette ─── */

function AffairsPulseView() {
    return (
        <div className="space-y-8 h-full flex flex-col pb-10">
            <div className="space-y-1">
                <h2 className="text-3xl font-black text-navy-dark tracking-tight uppercase">Affairs <span className="text-blue-primary">Pulse</span></h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Daily strategic news & editorial synthesis node.</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {[
                    { title: "Judicial Review Dynamics & Basic Structure", category: "POLITY", time: "5m read" },
                    { title: "Indo-Pacific Strategic Shift: Quad 2.0", category: "IR", time: "8m read" },
                    { title: "Monetary Policy Evolution & Inflation Targeting", category: "ECONOMY", time: "6m read" },
                    { title: "Net Zero Emissions: India's Path to 2070", category: "ENVIRONMENT", time: "10m read" },
                    { title: "Generative AI Governance: Global Challenges", category: "SCIENCE/TECH", time: "7m read" },
                    { title: "MSME Formalization: The Digital Push", category: "ECONOMY", time: "5m read" },
                    { title: "Coastal Erosion & Disaster Resilience", category: "GEOGRAPHY", time: "9m read" },
                    { title: "Central Asia Engagement: Connect Policy", category: "IR", time: "6m read" },
                ].map((item, i) => (
                    <div
                        key={i}
                        className="bg-white p-6 rounded-2xl border border-slate-200/50 shadow-sm hover:shadow-xl hover:border-blue-primary/30 transition-all cursor-pointer group"
                    >
                        <div className="flex items-start justify-between mb-5">
                            <div className="w-12 h-12 rounded-xl bg-navy-dark flex items-center justify-center text-blue-bright shadow-lg group-hover:scale-110 transition-all">
                                <Icon name="NewspaperIcon" size={24} />
                            </div>
                            <span className="text-[10px] font-black text-blue-primary bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest border border-blue-100">{item.category}</span>
                        </div>
                        <h4 className="text-base font-black text-navy-dark uppercase tracking-wide mb-4 group-hover:text-blue-primary transition-colors leading-tight">{item.title}</h4>
                        <div className="flex items-center gap-5 text-[10px] font-black text-slate-400 uppercase tracking-widest pt-4 border-t border-slate-50">
                            <span className="flex items-center gap-1.5"><Icon name="ClockIcon" size={12} className="text-blue-primary" /> {item.time}</span>
                            <span className="flex items-center gap-1.5"><Icon name="BookmarkIcon" size={12} className="text-blue-primary" /> SAVE FOR LATER</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function AIChatView() {
    return (
        <div className="flex-1 flex flex-col gap-6 pb-10">
            <div className="space-y-1">
                <h2 className="text-3xl font-black text-navy-dark tracking-tight uppercase">Kalam <span className="text-blue-primary">AI</span> Mentor</h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Context-aware conceptual intelligence node.</p>
            </div>

            <div className="flex-1 bg-white rounded-3xl border border-slate-200/50 shadow-xl flex flex-col overflow-hidden">
                <div className="flex-1 p-8 space-y-8 overflow-y-auto no-scrollbar bg-slate-50/20">
                    <div className="flex gap-5">
                        <div className="w-12 h-12 rounded-xl bg-navy-dark text-blue-bright flex items-center justify-center shrink-0 shadow-lg border border-white/10">
                            <Icon name="CommandLineIcon" size={24} />
                        </div>
                        <div className="bg-white p-6 rounded-[2rem] rounded-tl-none border border-slate-100 shadow-md max-w-2xl relative">
                            <div className="absolute top-2 right-4 flex gap-1 items-center opacity-30">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-primary animate-bounce [animation-delay:-0.3s]" />
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-primary animate-bounce [animation-delay:-0.15s]" />
                            </div>
                            <p className="text-base font-medium text-slate-600 leading-relaxed italic">
                                Greetings, Aspirant. I have synchronized my logic nodes with the <span className="text-navy-dark font-black">Historical Evolution</span> of the Indian Constitution. How can I facilitate your conceptual clarity today?
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-slate-100 bg-white">
                    <div className="relative group/input">
                        <input
                            placeholder="Type strategic query..."
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-6 px-10 outline-none focus:ring-8 ring-blue-primary/5 focus:bg-white focus:border-blue-primary transition-all font-black text-sm pr-20 uppercase tracking-widest"
                        />
                        <button className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-navy-dark text-white rounded-xl flex items-center justify-center shadow-2xl hover:bg-black transition-all">
                            <Icon name="PaperAirplaneIcon" size={20} className="text-blue-bright" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AIScannerView() {
    return (
        <div className="flex-1 flex flex-col gap-6 pb-10">
            <div className="space-y-1">
                <h2 className="text-3xl font-black text-navy-dark tracking-tight uppercase">AI <span className="text-blue-primary">Scanner</span></h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Instant Correction & Evaluation Node.</p>
            </div>

            <div className="flex-1 bg-white rounded-3xl border border-slate-200/50 shadow-xl flex flex-col overflow-hidden relative group">
                {/* Upload Zone */}
                <div className="flex-1 flex flex-col items-center justify-center p-10 text-center space-y-6 relative z-10">
                    <div className="w-24 h-24 rounded-3xl bg-navy-dark flex items-center justify-center text-blue-bright shadow-2xl border border-white/5 animate-pulse">
                        <Icon name="QrCodeIcon" size={48} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black text-navy-dark uppercase tracking-tight">Upload Your Response</h3>
                        <p className="text-slate-400 font-bold text-sm uppercase tracking-widest mt-2 max-w-md mx-auto">Upload a photo or PDF of your Mains answer sheet for instant AI diagnosis and correction.</p>
                    </div>
                    <button className="px-10 py-5 bg-navy-dark text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-[0_20px_40px_-10px_rgba(2,8,23,0.3)] hover:bg-black hover:scale-105 transition-all flex items-center gap-3">
                        <Icon name="ArrowUpTrayIcon" size={18} className="text-blue-bright" /> Initialize Scan
                    </button>
                    <div className="pt-8 flex gap-4 text-[9px] font-black text-slate-300 uppercase tracking-widest">
                        <span className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg">JPG/PNG</span>
                        <span className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg">PDF DOC</span>
                        <span className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg">MAX 10MB</span>
                    </div>
                </div>

                {/* Decorative Scanner Line */}
                <motion.div
                    animate={{ y: [0, 400, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-primary to-transparent opacity-20 z-0"
                />

                {/* Status Bar */}
                <div className="p-6 border-t border-slate-100 bg-slate-50/50 backdrop-blur-md flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                        <span className="text-[10px] font-black text-navy-dark uppercase tracking-widest">Scanner Optic Status: READY</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Daily Limit:</span>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map(i => <div key={i} className={cn("w-1.5 h-1.5 rounded-full", i <= 3 ? "bg-blue-primary" : "bg-slate-200")} />)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Scans (Placeholder for attractiveness) */}
            <div className="grid grid-cols-3 gap-6">
                {[
                    { title: "Ethics Case Analysis", score: "84/100", date: "YESTERDAY" },
                    { title: "Polity Mains Unit 4", score: "72/100", date: "2 DAYS AGO" },
                    { title: "Governance Essay", score: "NEEDS SYNC", date: "3 DAYS AGO" }
                ].map((scan, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200/50 shadow-sm flex items-center justify-between hover:shadow-md transition-all cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-blue-primary transition-colors">
                                <Icon name="CheckCircleIcon" size={20} />
                            </div>
                            <div>
                                <h4 className="text-[11px] font-black text-navy-dark uppercase tracking-tight">{scan.title}</h4>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">{scan.date}</p>
                            </div>
                        </div>
                        <span className="text-[10px] font-black text-blue-primary">{scan.score}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function MainsBankView() {
    return (
        <div className="space-y-8 h-full flex flex-col pb-10">
            <div className="space-y-1">
                <h2 className="text-3xl font-black text-navy-dark tracking-tight uppercase">Mains <span className="text-blue-primary">Bank</span></h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Descriptive model answers & topper response node.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {[
                    { title: "Structural Evolution of Parliament", qs: "GS-II", year: "2024 EXPECTED", trend: "HIGH" },
                    { title: "Green Hydrogen Economy Prospects", qs: "GS-III", year: "PYQ 2023", trend: "TOP" },
                    { title: "Ethical Dimensions of AI Governance", qs: "GS-IV", year: "MODEL SET", trend: "NEW" },
                    { title: "Urban Flooding & Disaster Resilience", qs: "GS-III", year: "PYQ 2022", trend: "REPEATED" },
                ].map((item, idx) => (
                    <div
                        key={idx}
                        className="bg-white p-6 rounded-2xl border border-slate-200/50 flex items-center justify-between hover:shadow-xl hover:border-blue-primary/30 transition-all cursor-pointer group"
                    >
                        <div className="flex items-center gap-6">
                            <div className="w-14 h-14 rounded-xl bg-navy-dark text-blue-bright flex items-center justify-center group-hover:scale-110 transition-all shadow-lg border border-white/5">
                                <Icon name="DocumentTextIcon" size={24} />
                            </div>
                            <div>
                                <h4 className="text-lg font-black text-navy-dark group-hover:text-blue-primary transition-colors uppercase tracking-tight">{item.title}</h4>
                                <div className="flex items-center gap-5 mt-2">
                                    <span className="text-[10px] font-black text-blue-primary uppercase tracking-widest border border-blue-100 px-3 py-1 rounded-lg">
                                        {item.qs}
                                    </span>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        SOURCE: {item.year}
                                    </span>
                                    <span className="text-[9px] font-black px-3 py-1 bg-navy-dark text-blue-bright rounded-lg uppercase tracking-widest">
                                        {item.trend} PROBABILITY
                                    </span>
                                </div>
                            </div>
                        </div>
                        <button className="px-6 py-3 bg-navy-dark text-white rounded-xl font-black text-[10px] uppercase tracking-[0.3em] flex items-center gap-3 hover:bg-black transition-all shadow-lg">
                            SYNC DATA <Icon name="ArrowDownTrayIcon" size={12} className="text-blue-bright" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function MockTestView({ onEnterArena }: { onEnterArena: (test: any) => void }) {
    return (
        <div className="space-y-8 h-full flex flex-col pb-10">
            <div className="space-y-1">
                <h2 className="text-3xl font-black text-navy-dark tracking-tight uppercase">Syllabus <span className="text-blue-primary">Arena</span></h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">All-India real-time simulation nodes.</p>
            </div>

            <div className="space-y-5">
                {[
                    { id: "104", type: "Full Length", stress: "High", success: "68%", subjects: "All GS" },
                    { id: "212", type: "Unit Drill", stress: "Moderate", success: "92%", subjects: "Polity & IR" },
                    { id: "305", type: "PYQ Sync", stress: "Elite", success: "45%", subjects: "Economy" },
                ].map((test, i) => (
                    <div
                        key={test.id}
                        className="bg-white p-8 rounded-[2rem] border border-slate-200/50 flex flex-col lg:flex-row items-center justify-between hover:shadow-2xl transition-all group overflow-hidden relative shadow-sm"
                    >
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-primary" />

                        <div className="flex flex-col sm:flex-row items-center gap-8 flex-1">
                            <div className="w-20 h-20 rounded-2xl bg-navy-dark text-blue-bright flex flex-col items-center justify-center shadow-xl border border-white/5 group-hover:rotate-3 transition-transform">
                                <span className="text-[10px] font-black opacity-40">GRID</span>
                                <NumberTicker value={test.id} className="text-2xl font-[1000] leading-none" />
                            </div>

                            <div className="flex-1 space-y-4">
                                <div className="flex items-center gap-3">
                                    <h4 className="text-xl font-black text-navy-dark uppercase tracking-tight">Arena Simulation: {test.type}</h4>
                                    <span className="px-3 py-1 bg-blue-50 text-blue-primary text-[8px] font-black rounded-lg uppercase tracking-widest border border-blue-100 italic">Synchronized</span>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                                    <div className="space-y-1">
                                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Stress Level</p>
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-0.5">
                                                {[1, 2, 3].map(dot => (
                                                    <div key={dot} className={cn("w-1.5 h-3 rounded-full", test.stress === 'High' && dot <= 3 ? "bg-red-500" : test.stress === 'Moderate' && dot <= 2 ? "bg-amber-500" : dot <= 1 ? "bg-emerald-500" : "bg-slate-100")} />
                                                ))}
                                            </div>
                                            <span className="text-[10px] font-black text-navy-dark uppercase">{test.stress}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Success Prob.</p>
                                        <NumberTicker value={test.success} className="text-sm font-black text-blue-primary uppercase" />
                                    </div>

                                    <div className="space-y-1">
                                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Core Modules</p>
                                        <p className="text-[10px] font-black text-navy-dark uppercase truncate max-w-[80px]">{test.subjects}</p>
                                    </div>

                                    <div className="space-y-1">
                                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Mission Clock</p>
                                        <p className="text-[10px] font-black text-navy-dark uppercase flex items-center gap-1">
                                            <Icon name="ClockIcon" size={12} className="text-blue-primary" /> 120M
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 lg:mt-0 lg:pl-10 lg:border-l border-slate-100 flex flex-col items-center gap-4">
                            <div className="text-center">
                                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Status</p>
                                <p className="text-[10px] font-black text-emerald-500 uppercase flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Ready
                                </p>
                            </div>
                            <button
                                onClick={() => onEnterArena(test)}
                                className="px-10 py-5 bg-navy-dark text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-[0_20px_40px_-10px_rgba(2,8,23,0.3)] hover:bg-blue-primary hover:-translate-y-1 transition-all active:scale-95"
                            >
                                Enter Arena
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function NotesView() {
    return (
        <div className="space-y-8 h-full flex flex-col pb-10">
            <div className="space-y-1">
                <h2 className="text-3xl font-black text-navy-dark tracking-tight uppercase">Smart <span className="text-blue-primary">Vault</span></h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Personal Knowledge Asset Repository.</p>
            </div>

            <div className="grid grid-cols-3 gap-6">
                {['Environmental Strategy', 'Internal Security Node', 'Ethics Case Analysis'].map((t, idx) => (
                    <div
                        key={idx}
                        className="bg-white p-7 rounded-3xl border border-slate-200/50 space-y-5 hover:shadow-2xl hover:border-blue-primary/30 transition-all cursor-pointer group shadow-sm"
                    >
                        <div className="flex justify-between items-center">
                            <div className="w-12 h-12 rounded-xl bg-navy-dark text-blue-bright flex items-center justify-center shadow-lg border border-white/5">
                                <Icon name="DocumentDuplicateIcon" size={24} />
                            </div>
                            <span className="w-2 h-2 rounded-full bg-blue-primary/40 animate-pulse" />
                        </div>
                        <div>
                            <h4 className="text-base font-black text-navy-dark uppercase tracking-wide leading-tight group-hover:text-blue-primary transition-colors">{t}</h4>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2">LATEST SYNC: TODAY</p>
                        </div>
                        <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden shadow-inner p-[1px]">
                            <div className="h-full bg-blue-primary w-2/3 rounded-full" />
                        </div>
                    </div>
                ))}
                <div className="bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-4 p-8 text-slate-400 hover:border-blue-primary/30 hover:bg-blue-primary/5 hover:text-blue-primary transition-all cursor-pointer group">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                        <Icon name="PlusIcon" size={24} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest">Initialize Node</span>
                </div>
            </div>
        </div>
    );
}
