"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Icon from "@/components/ui/AppIcon";
import { useRouter } from "next/navigation";

const adminNav = [
    { id: "courses", label: "Course Architect", icon: "RectangleGroupIcon" },
    { id: "notes", label: "Notes Vault", icon: "CloudArrowUpIcon" },
    { id: "analytics", label: "Global Insights", icon: "ChartBarIcon" },
    { id: "users", label: "User Access", icon: "UsersIcon" },
];

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState("courses");
    const [courses, setCourses] = useState([
        { id: 1, title: "UPSC CSE Masterclass 2026", status: "Active", students: "45K", modules: 124 },
        { id: 2, title: "SSC CGL Tier 1 & 2 Complete", status: "Review", students: "32K", modules: 86 },
        { id: 3, title: "TNPSC Group 1 Foundation", status: "Maintenance", students: "19K", modules: 110 },
    ]);
    const [notes, setNotes] = useState([
        { id: 1, name: "EthicsCase_Topper_Sync.pdf", status: "Deployed", size: "2.4 MB" },
        { id: 2, name: "Polity_Master_Notes_V2.pdf", status: "In Vault", size: "15.8 MB" },
    ]);
    const [notification, setNotification] = useState<{ message: string, type: 'success' | 'info' } | null>(null);

    const router = useRouter();

    const notify = (message: string, type: 'success' | 'info' = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    return (
        <div className="flex h-screen bg-[#020817] text-white overflow-hidden font-sans">
            {/* ─── TOAST NOTIFICATION ─── */}
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: -100 }}
                        animate={{ opacity: 1, y: 20 }}
                        exit={{ opacity: 0, y: -100 }}
                        className="fixed top-0 left-1/2 -translate-x-1/2 z-[100] bg-white text-navy-dark px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-blue-primary/20 backdrop-blur-xl"
                    >
                        <div className="w-8 h-8 rounded-lg bg-blue-primary/10 flex items-center justify-center text-blue-primary">
                            <Icon name={notification.type === 'success' ? "CheckCircleIcon" : "InformationCircleIcon"} size={20} />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest">{notification.message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ─── ADMIN SIDEBAR ─── */}
            <aside className="w-80 bg-[#0a1628]/50 border-r border-white/5 flex flex-col relative z-20 backdrop-blur-xl">
                <div className="p-8 flex flex-col h-full">
                    {/* Brand Header */}
                    <div className="flex items-center gap-4 mb-14 group cursor-pointer" onClick={() => router.push('/')}>
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center shadow-xl shadow-blue-primary/20">
                            <Icon name="ShieldCheckIcon" size={24} className="text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-[1000] tracking-tighter italic text-white leading-none">Kalam <span className="text-blue-primary text-white">CMD</span></h2>
                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1 text-white">Admin Command Center</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 space-y-2">
                        {adminNav.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={cn(
                                    "w-full relative flex items-center gap-4 p-4 rounded-2xl transition-all duration-500 group overflow-hidden",
                                    activeTab === item.id
                                        ? "bg-blue-primary/10 text-white border border-blue-primary/20 shadow-lg shadow-blue-primary/5"
                                        : "hover:bg-white/5 text-slate-400 hover:text-white"
                                )}
                            >
                                <Icon
                                    name={item.icon}
                                    size={20}
                                    className={cn("transition-colors duration-500", activeTab === item.id ? "text-blue-primary" : "text-slate-500 group-hover:text-blue-primary")}
                                />
                                <span className="font-black text-xs uppercase tracking-widest leading-none text-white">{item.label}</span>

                                {activeTab === item.id && (
                                    <motion.div
                                        layoutId="admin-indicator"
                                        className="absolute right-0 top-0 h-full w-1 bg-blue-primary"
                                    />
                                )}
                            </button>
                        ))}
                    </nav>

                    {/* Status Monitor */}
                    <div className="mt-auto pt-8 border-t border-white/5">
                        <div className="bg-white/5 p-6 rounded-3xl border border-white/5 space-y-3">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-white">Server Uptime</span>
                                <span className="text-[10px] font-black text-green-500 uppercase tracking-widest animate-pulse">99.9% LIVE</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden shadow-inner">
                                <div className="h-full bg-blue-primary w-[88%] shadow-[0_0_15px_#1a73e8]" />
                            </div>
                            <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest text-center text-white">Node Security: LEVEL 4</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* ─── MAIN PANEL ─── */}
            <main className="flex-1 flex flex-col relative overflow-hidden bg-[radial-gradient(circle_at_top_right,rgba(26,115,232,0.03),transparent)]">
                {/* Header */}
                <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-white/[0.01] backdrop-blur-md relative z-10">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2.5 px-4 py-2 bg-blue-primary/10 border border-blue-primary/20 rounded-xl text-white">
                            <div className="w-2 h-2 rounded-full bg-blue-primary animate-pulse shadow-[0_0_10px_#1a73e8]" />
                            <span className="text-[10px] font-black text-blue-primary uppercase tracking-[0.2em] text-white">Operational Status: Elite</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 text-white">
                        <div className="flex items-center gap-4 cursor-pointer group px-6 border-r border-white/5 text-white">
                            <div className="text-right">
                                <p className="text-xs font-[1000] text-white leading-none uppercase">Chief Admin</p>
                                <p className="text-[9px] font-black text-blue-primary uppercase tracking-widest mt-1.5 opacity-60 text-white">Master Node</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center text-white shadow-xl">
                                <Icon name="ShieldCheckIcon" size={20} className="text-white" />
                            </div>
                        </div>
                        <button
                            onClick={() => router.push('/admin/login')}
                            className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/10 text-white"
                        >
                            <Icon name="ArrowRightStartOnRectangleIcon" size={20} />
                        </button>
                    </div>
                </header>

                {/* Dashboard Content Zone */}
                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <div className="max-w-6xl mx-auto flex flex-col h-full text-white">
                        <AnimatePresence mode="wait">
                            {activeTab === "courses" && (
                                <CourseArchitectView
                                    courses={courses}
                                    onUpdate={(newCourses) => { setCourses(newCourses); notify("Course Database Synchronized"); }}
                                />
                            )}
                            {activeTab === "notes" && (
                                <NotesVaultView
                                    notes={notes}
                                    onUpload={(note) => { setNotes([note, ...notes]); notify("Security Asset Deployed"); }}
                                />
                            )}
                            {activeTab === "analytics" && (
                                <motion.div
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    className="flex-1 flex flex-col items-center justify-center text-center space-y-6"
                                >
                                    <div className="w-24 h-24 rounded-full bg-blue-primary/5 border border-blue-primary/10 flex items-center justify-center text-blue-primary">
                                        <Icon name="ChartBarIcon" size={48} className="animate-pulse" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-[1000] uppercase tracking-tighter italic">Analytics Engine</h3>
                                        <p className="text-slate-500 text-xs uppercase tracking-widest mt-3 font-bold max-w-sm mx-auto">Initializing global tracking nodes. Real-time data sync in progress.</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
}

/* ─── REAL-TIME COURSE ARCHITECT ─── */

function CourseArchitectView({ courses, onUpdate }: { courses: any[], onUpdate: (c: any[]) => void }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [tempTitle, setTempTitle] = useState("");

    const handleEdit = (id: number, currentTitle: string) => {
        setEditingId(id);
        setTempTitle(currentTitle);
    };

    const handleSave = (id: number) => {
        const updated = courses.map(c => c.id === id ? { ...c, title: tempTitle } : c);
        onUpdate(updated);
        setEditingId(null);
    };

    const handleDelete = (id: number) => {
        onUpdate(courses.filter(c => c.id !== id));
    };

    const addNew = () => {
        const nextId = courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1;
        onUpdate([...courses, { id: nextId, title: "NEW STRATEGIC MODULE", status: "Active", students: "0", modules: 0 }]);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
        >
            <div className="flex items-end justify-between">
                <div className="space-y-1.5 text-left">
                    <h2 className="text-4xl font-[1000] uppercase tracking-tight italic">Course <span className="text-blue-primary">Architect</span></h2>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em]">Live curriculum management & structural updates.</p>
                </div>
                <button
                    onClick={addNew}
                    className="px-8 py-4 bg-blue-primary text-white rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-2xl hover:bg-blue-bright transition-all flex items-center gap-3"
                >
                    <Icon name="PlusIcon" size={18} /> Deploy New Course
                </button>
            </div>

            <div className="grid grid-cols-1 gap-5">
                <AnimatePresence mode="popLayout">
                    {courses.map((course, idx) => (
                        <motion.div
                            layout
                            key={course.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-white/5 border border-white/10 rounded-3xl p-8 flex items-center justify-between hover:bg-white/[0.08] transition-all group shadow-sm hover:shadow-2xl hover:border-blue-primary/30 text-white"
                        >
                            <div className="flex items-center gap-8 text-white">
                                <div className="w-16 h-16 rounded-2xl bg-navy-dark text-blue-bright flex items-center justify-center shadow-lg border border-white/5 group-hover:scale-110 transition-all duration-500">
                                    <Icon name="AcademicCapIcon" size={32} />
                                </div>
                                <div className="text-left">
                                    {editingId === course.id ? (
                                        <div className="flex items-center gap-3">
                                            <input
                                                value={tempTitle}
                                                onChange={(e) => setTempTitle(e.target.value)}
                                                className="bg-white/10 border border-blue-primary/30 rounded-xl px-4 py-2 text-xl font-black uppercase tracking-tight outline-none w-80 focus:ring-4 ring-blue-primary/10"
                                                autoFocus
                                            />
                                            <button onClick={() => handleSave(course.id)} className="p-3 bg-blue-primary text-white rounded-xl shadow-lg shadow-blue-primary/20 hover:bg-blue-bright transition-all">
                                                <Icon name="CheckIcon" size={20} />
                                            </button>
                                        </div>
                                    ) : (
                                        <h4 className="text-xl font-black uppercase tracking-tight mb-2 group-hover:text-blue-primary transition-colors text-white">{course.title}</h4>
                                    )}
                                    <div className="flex gap-6 mt-1">
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                            <Icon name="UsersIcon" size={14} className="text-blue-primary" /> {course.students} Aspirants
                                        </span>
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                            <Icon name="RectangleGroupIcon" size={14} className="text-blue-primary" /> {course.modules} Units
                                        </span>
                                        <span className={cn(
                                            "text-[9px] font-black px-3 py-1 rounded-lg uppercase tracking-widest",
                                            course.status === "Active" ? "bg-green-500/10 text-green-500 border border-green-500/20" : "bg-orange-500/10 text-orange-500 border border-orange-500/20"
                                        )}>
                                            {course.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => handleEdit(course.id, course.title)}
                                    className="p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                                >
                                    <Icon name="PencilSquareIcon" size={20} />
                                </button>
                                <button
                                    onClick={() => handleDelete(course.id)}
                                    className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 hover:text-white hover:bg-red-500 transition-all font-black text-[10px] uppercase tracking-widest"
                                >
                                    Delete
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

/* ─── REAL-TIME NOTES VAULT ─── */

function NotesVaultView({ notes, onUpload }: { notes: any[], onUpload: (n: any) => void }) {
    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const simulateUpload = () => {
        setIsUploading(true);
        setProgress(0);

        let p = 0;
        const interval = setInterval(() => {
            p += Math.random() * 30;
            if (p >= 100) {
                p = 100;
                clearInterval(interval);
                setTimeout(() => {
                    onUpload({
                        id: Date.now(),
                        name: `Strategic_Brief_${Math.floor(Math.random() * 100)}.pdf`,
                        status: "Deployed",
                        size: `${(Math.random() * 5 + 1).toFixed(1)} MB`
                    });
                    setIsUploading(false);
                }, 500);
            }
            setProgress(p);
        }, 300);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
        >
            <div className="space-y-1.5 text-left">
                <h2 className="text-4xl font-[1000] uppercase tracking-tight italic">Notes <span className="text-blue-primary">Vault</span></h2>
                <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em]">High-Security asset upload & distribution node.</p>
            </div>

            <div className="relative group">
                <div className={cn(
                    "bg-white/[0.03] border-2 border-dashed rounded-[3rem] p-20 flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden transition-all duration-700",
                    isUploading ? "border-blue-primary bg-blue-primary/5" : "border-white/10 hover:border-blue-primary/30"
                )}>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-primary to-transparent opacity-20" />

                    {isUploading ? (
                        <div className="w-full max-w-md space-y-6">
                            <div className="relative h-4 w-full bg-white/5 rounded-full overflow-hidden shadow-inner p-[2px]">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    className="h-full bg-gradient-to-r from-blue-primary to-blue-bright rounded-full shadow-[0_0_20px_#1a73e8]"
                                />
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.4em] text-blue-primary">
                                <span>Encrypting Data Packet</span>
                                <span className="animate-pulse">{Math.floor(progress)}% SYNCED</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="w-24 h-24 rounded-3xl bg-blue-primary/10 flex items-center justify-center text-blue-primary shadow-2xl animate-pulse group-hover:scale-110 transition-transform duration-700">
                                <Icon name="CloudArrowUpIcon" size={48} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-[1000] uppercase tracking-tighter italic">Initialize Secure Upload</h3>
                                <p className="text-slate-500 font-bold text-xs uppercase tracking-[0.2em] mt-3 max-w-sm mx-auto leading-relaxed italic">Drop candidate PDFs or high-definition lecture assets here for encryption and deployment.</p>
                            </div>
                            <button
                                onClick={simulateUpload}
                                className="px-12 py-5 bg-blue-primary text-white rounded-3xl font-black text-xs uppercase tracking-[0.4em] shadow-[0_25px_50px_-12px_rgba(26,115,232,0.4)] hover:bg-blue-bright hover:-translate-y-1 transition-all"
                            >
                                Access Local Files
                            </button>
                        </>
                    )}
                </div>
            </div>

            <div className="space-y-6">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Secure Deployment History</p>
                <div className="grid grid-cols-1 gap-3">
                    <AnimatePresence mode="popLayout">
                        {notes.map((note) => (
                            <motion.div
                                key={note.id}
                                layout
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between group hover:border-blue-primary/20 transition-all text-white"
                            >
                                <div className="flex items-center gap-5 text-white">
                                    <div className="w-10 h-10 rounded-xl bg-navy-dark flex items-center justify-center text-blue-primary group-hover:scale-110 transition-transform">
                                        <Icon name="DocumentTextIcon" size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black uppercase tracking-widest text-white leading-none">{note.name}</p>
                                        <p className="text-[9px] font-bold text-slate-500 mt-2 uppercase tracking-widest">SIZE: {note.size} <span className="mx-2">|</span> ID: #{note.id}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className={cn(
                                        "text-[9px] font-black px-4 py-1 rounded-full uppercase tracking-widest",
                                        note.status === "Deployed" ? "bg-green-500/10 text-green-500 border border-green-500/20" : "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                                    )}>
                                        {note.status}
                                    </span>
                                    <button className="text-slate-600 hover:text-red-500 transition-colors">
                                        <Icon name="TrashIcon" size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
}
