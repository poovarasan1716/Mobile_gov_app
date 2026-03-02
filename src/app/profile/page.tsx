"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import PremiumHeader from "@/components/PremiumHeader";

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [scanned, setScanned] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setScanned(true), 1500);
        return () => clearTimeout(timer);
    }, []);

    // Tactical stats for performance matrix
    const matrixStats = [
        { label: "Syllabus Mastery", value: "68%", sub: "+12% this week", color: "text-blue-primary", icon: "BookOpenIcon" },
        { label: "Battle Readiness", value: "84.2", sub: "Top 2% Globally", color: "text-emerald-500", icon: "BoltIcon" },
        { label: "Session Integrity", value: "98%", sub: "14 Day Streak", color: "text-amber-500", icon: "ShieldCheckIcon" },
        { label: "Data Synchronized", value: "1.2GB", sub: "Cloud Secure", color: "text-purple-500", icon: "CloudArrowUpIcon" },
    ];

    const targetExams = [
        { name: "UPSC Civil Services", status: "Primary Target", focus: "General Studies", color: "bg-blue-primary" },
        { name: "SSC CGL 2025", status: "Secondary Objective", focus: "Quantitative Aptitude", color: "bg-purple-600" }
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans text-navy-dark overflow-x-hidden">
            <PremiumHeader />

            <main className="flex-1 pt-24 pb-20 px-4 md:px-8">
                <div className="max-w-6xl mx-auto space-y-8">

                    {/* ─── COMMANDER PROFILE HEADER ─── */}
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-primary to-blue-bright rounded-[3rem] blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative bg-white border border-slate-200/50 rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden">

                            {/* Decorative Grid Background */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(#0047FF 1px, transparent 1px), linear-gradient(90deg, #0047FF 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>

                            <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                                {/* Profile Picture / Avatar Node */}
                                <div className="relative">
                                    <div className="w-40 h-40 rounded-[2.5rem] bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center text-6xl font-[1000] text-white shadow-2xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                                        {user?.name?.charAt(0) || "U"}
                                        {/* Scanner Line Effect */}
                                        <motion.div
                                            animate={{ top: ['0%', '100%', '0%'] }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                            className="absolute left-0 right-0 h-1 bg-white/40 blur-[2px] z-20"
                                        />
                                    </div>
                                    <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-white rounded-2xl shadow-xl border border-blue-50 flex items-center justify-center text-blue-primary">
                                        <Icon name="CameraIcon" size={20} />
                                    </div>
                                    {/* Rotating Ring */}
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                        className="absolute -inset-4 border-2 border-dashed border-blue-primary/20 rounded-[3.5rem] pointer-events-none"
                                    />
                                </div>

                                <div className="flex-1 text-center md:text-left space-y-4">
                                    <div>
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-primary/10 text-blue-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4 border border-blue-primary/10">
                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-primary animate-pulse" />
                                            Active Induction: Elite Level
                                        </div>
                                        <h1 className="text-4xl md:text-5xl font-[1000] text-navy-dark tracking-tighter leading-none italic uppercase">
                                            {user?.name || "Premium Aspirant"}
                                        </h1>
                                        <p className="text-slate-400 font-bold text-sm mt-2 flex items-center justify-center md:justify-start gap-2">
                                            <Icon name="EnvelopeIcon" size={14} />
                                            {user?.email || "syncing intelligence..."}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                        <button className="px-6 py-3 bg-navy-dark text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black transition-all shadow-lg shadow-navy-dark/20">
                                            Modify Protocols
                                        </button>
                                        <button
                                            onClick={() => { logout(); router.replace("/"); }}
                                            className="px-6 py-3 border border-red-100 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-50 transition-all"
                                        >
                                            Deactivate Session
                                        </button>
                                    </div>
                                </div>

                                {/* HUD Identity Gauge */}
                                <div className="hidden lg:block w-48 p-6 bg-slate-50 border border-slate-100 rounded-[2rem] text-center">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Sync Status</p>
                                    <div className="relative w-20 h-20 mx-auto mb-3">
                                        <svg className="w-full h-full rotate-[-90deg]">
                                            <circle cx="40" cy="40" r="35" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                                            <motion.circle
                                                cx="40" cy="40" r="35" fill="none" stroke="#0047FF" strokeWidth="8"
                                                strokeDasharray="220"
                                                initial={{ strokeDashoffset: 220 }}
                                                animate={{ strokeDashoffset: 220 - (220 * 0.92) }}
                                                transition={{ duration: 2, delay: 0.5 }}
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center text-sm font-black">92%</div>
                                    </div>
                                    <p className="text-[10px] font-black text-blue-primary uppercase italic">Synchronized</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-8">
                        {/* ─── PERFORMANCE MATRIX ─── */}
                        <div className="lg:col-span-8 space-y-8">
                            <div className="grid sm:grid-cols-2 gap-4">
                                {matrixStats.map((stat, i) => (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="bg-white border border-slate-200/50 p-6 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all cursor-crosshair group"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={cn("w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center transition-colors group-hover:bg-blue-primary group-hover:text-white", stat.color)}>
                                                <Icon name={stat.icon} size={20} />
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Stability</p>
                                                <div className="flex gap-0.5 mt-1">
                                                    {[1, 2, 3, 4, 5].map(v => <div key={v} className={cn("w-1 h-3 rounded-full", v <= 4 ? "bg-blue-primary" : "bg-slate-200")} />)}
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                                        <div className="flex items-baseline gap-2">
                                            <h3 className="text-2xl font-[1000] text-navy-dark tracking-tighter uppercase italic">{stat.value}</h3>
                                            <span className="text-[9px] font-black text-emerald-500 uppercase">{stat.sub}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Syllabus Mastery Visualizer */}
                            <div className="bg-white border border-slate-200/50 rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h3 className="text-xl font-[1000] text-navy-dark tracking-tighter uppercase italic">Strategic Mastery Grid</h3>
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Real-time syllabus decomposition</p>
                                    </div>
                                    <Icon name="ChartBarIcon" size={24} className="text-blue-primary opacity-50" />
                                </div>

                                <div className="space-y-6">
                                    {[
                                        { name: "General Studies I (History/Geo)", progress: 75, color: "bg-blue-primary" },
                                        { name: "General Studies II (Polity/IR)", progress: 42, color: "bg-purple-600" },
                                        { name: "General Studies III (Economy/Tech)", progress: 91, color: "bg-emerald-500" },
                                        { name: "Current Tactical Intelligence", progress: 66, color: "bg-amber-500" },
                                    ].map((subj, i) => (
                                        <div key={subj.name} className="space-y-2">
                                            <div className="flex justify-between text-[10px] font-black text-navy-dark uppercase tracking-widest">
                                                <span>{subj.name}</span>
                                                <span>{subj.progress}%</span>
                                            </div>
                                            <div className="h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${subj.progress}%` }}
                                                    transition={{ duration: 1.5, delay: 0.5 + (i * 0.1) }}
                                                    className={cn("h-full rounded-full relative", subj.color)}
                                                >
                                                    <div className="absolute top-0 right-0 w-4 h-full bg-white/20 animate-pulse" />
                                                </motion.div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ─── INTELLIGENCE VAULT (SIDEBAR) ─── */}
                        <div className="lg:col-span-4 space-y-6">
                            {/* Target Exams */}
                            <div className="bg-navy-dark rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                                <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-6 text-blue-bright italic">Tactical Targets</h3>
                                <div className="space-y-4">
                                    {targetExams.map((exam, i) => (
                                        <div key={exam.name} className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className={cn("px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest text-white shadow-lg", exam.color)}>
                                                    {exam.status}
                                                </span>
                                                <Icon name="TargetIcon" size={14} className="text-blue-bright opacity-50 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                            <p className="text-xs font-black uppercase tracking-tight">{exam.name}</p>
                                            <p className="text-[9px] text-slate-400 font-bold mt-1 uppercase">Field: {exam.focus}</p>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-6 py-4 bg-blue-primary text-white rounded-xl text-[9px] font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-primary/20 hover:bg-blue-bright transition-all">
                                    Add Strategic Objective
                                </button>
                            </div>

                            {/* Session Integrity / Activity */}
                            <div className="bg-white border border-slate-200/50 rounded-[2.5rem] p-8 shadow-xl">
                                <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-6 text-navy-dark italic">Activity Log</h3>
                                <div className="space-y-6">
                                    {[
                                        { time: "02:14 PM", action: "Simulation Terminal Sync", status: "Success", icon: "ArrowPathIcon" },
                                        { time: "Yesterday", action: "Mock Test Node #428 Complete", status: "High Performance", icon: "TrophyIcon" },
                                        { time: "2 Days Ago", action: "Intelligence Pack: Polity 2.0", status: "Inducted", icon: "ChevronRightIcon" },
                                    ].map((log, i) => (
                                        <div key={i} className="flex gap-4 group cursor-help">
                                            <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-blue-primary shrink-0 group-hover:bg-blue-primary group-hover:text-white transition-all">
                                                <Icon name={log.icon} size={14} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-navy-dark uppercase tracking-tight leading-tight">{log.action}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-[8px] font-black text-slate-400 uppercase">{log.time}</span>
                                                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                                                    <span className="text-[8px] font-black text-blue-primary uppercase tracking-widest">{log.status}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Tactical Footer Overlay */}
            <footer className="h-10 bg-white border-t border-slate-200 px-8 flex items-center justify-between text-[8px] font-black text-slate-400 uppercase tracking-[0.3em] relative z-20">
                <div className="flex items-center gap-6">
                    <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Bio-Auth Confirmed
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-primary animate-pulse" />
                        Network Encrypted
                    </span>
                </div>
                <div>Operational Grid ID: 8847-PX-92</div>
            </footer>
        </div>
    );
}
