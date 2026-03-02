"use client";

import React, { useState, useEffect, useRef } from "react";
import PremiumHeader from "@/components/PremiumHeader";
import Footer from "@/components/Footer";
import Icon from "@/components/ui/AppIcon";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring, useScroll, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

/* ─── Data ─── */
const categories = [
    { id: "all", label: "All Exams", icon: "RectangleGroupIcon" },
    { id: "upsc", label: "UPSC CSE", icon: "BuildingLibraryIcon" },
    { id: "ssc", label: "SSC / Railway", icon: "BoltIcon" },
    { id: "banking", label: "Banking / IBPS", icon: "BanknotesIcon" },
    { id: "state", label: "State PSC (TNPSC)", icon: "AcademicCapIcon" },
];

const plans = (annual: boolean) => [
    {
        id: "starter",
        name: "Starter",
        duration: annual ? "12 Months" : "3 Months",
        price: annual ? "₹2,999" : "₹999",
        color: "from-blue-400 to-blue-600",
        features: ["50+ Sectional Tests", "PDF Study Notes", "Daily Current Affairs", "Performance Dashboard"],
        tag: "Foundation",
        icon: "RocketLaunchIcon"
    },
    {
        id: "pro",
        name: "Pro",
        duration: annual ? "12 Months" : "6 Months",
        price: annual ? "₹4,499" : "₹2,499",
        color: "from-blue-600 to-indigo-700",
        features: ["Everything in Starter", "Unlimited Mock Tests", "PYQ Solved Papers", "Live Rank Predictor", "Priority Support"],
        tag: "Most Popular",
        icon: "SparklesIcon",
        recommended: true
    },
    {
        id: "ultimate",
        name: "Ultimate",
        duration: annual ? "12 Months" : "12 Months",
        price: annual ? "₹7,999" : "₹4,999",
        color: "from-amber-400 to-orange-600",
        features: ["Everything in Pro", "1-on-1 Mentor Call", "Custom Roadmap", "Interview Prep Module", "Expert Strategy Guide"],
        tag: "Best Value",
        icon: "TrophyIcon"
    }
];

const courseCatalog = [
    { id: 1, category: "upsc", title: "UPSC IAS 2026 Masterclass", students: "45K+", rating: 4.9, image: "🏛️", modules: 124, hours: 320, level: "Advanced", price: "₹9,999" },
    { id: 2, category: "ssc", title: "SSC CGL Tier 1 & 2 Complete", students: "32K+", rating: 4.8, image: "⚡", modules: 86, hours: 180, level: "Intermediate", price: "₹4,999" },
    { id: 3, category: "banking", title: "IBPS PO / Clerk Foundation", students: "28K+", rating: 4.7, image: "🏦", modules: 92, hours: 210, level: "Foundation", price: "₹3,999" },
    { id: 4, category: "state", title: "TNPSC Group 1-4 Mega Pack", students: "19K+", rating: 4.6, image: "📜", modules: 110, hours: 260, level: "Advanced", price: "₹5,999" },
    { id: 5, category: "upsc", title: "Geography Optional Special", students: "12K+", rating: 4.9, image: "🌍", modules: 45, hours: 120, level: "Specialized", price: "₹7,499" },
    { id: 6, category: "ssc", title: "RRB NTPC / JE Fast Track", students: "24K+", rating: 4.5, image: "🚆", modules: 74, hours: 160, level: "Foundation", price: "₹2,999" },
];

/* ─── Components ─── */

function CourseCard({ course, idx, onEnroll }: { course: any; idx: number; onEnroll: (data: any) => void }) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - left) / width);
        mouseY.set((e.clientY - top) / height);
    };

    // Category Color Mapping
    const colorMap: Record<string, string> = {
        upsc: "from-blue-600 to-indigo-700",
        ssc: "from-emerald-500 to-teal-700",
        banking: "from-amber-400 to-orange-600",
        state: "from-rose-500 to-pink-700",
    };
    const accentColor = colorMap[course.category] || "from-blue-500 to-blue-700";

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: idx * 0.1 }}
            onMouseMove={handleMouseMove}
            whileHover={{ y: -12 }}
            className="group relative bg-[#ffffff] rounded-[2.5rem] border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] transition-all duration-500 overflow-hidden"
        >
            {/* Top Color Accent */}
            <div className={cn("absolute top-0 left-0 right-0 h-2 bg-gradient-to-r opacity-90", accentColor)} />

            {/* Content Area */}
            <div className="p-8 pb-10 flex flex-col h-full relative z-10">
                {/* Header: Icon & Category */}
                <div className="flex items-start justify-between mb-8">
                    <div className="relative">
                        <div className={cn("w-16 h-16 rounded-[1.25rem] bg-gradient-to-br flex items-center justify-center text-4xl shadow-lg ring-4 ring-white transition-all duration-500 group-hover:scale-110", accentColor)}>
                            <span className="drop-shadow-md">{course.image}</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-end">
                        <span className={cn("px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-white shadow-sm bg-gradient-to-r", accentColor)}>
                            {course.category}
                        </span>
                        <div className="flex items-center gap-1.5 mt-2 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100 shadow-inner">
                            <Icon name="StarIcon" size={12} className="text-amber-500 fill-amber-500" />
                            <span className="text-[11px] font-black text-slate-700">{course.rating}</span>
                        </div>
                    </div>
                </div>

                {/* Main Text Content */}
                <div className="space-y-4 flex-1">
                    <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tight group-hover:text-blue-primary transition-colors">
                        {course.title}
                    </h3>

                    <div className="flex flex-wrap gap-2.5">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-500">
                            <Icon name="DocumentTextIcon" size={12} className="text-blue-primary/60" />
                            {course.modules} Modules
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-500">
                            <Icon name="ClockIcon" size={12} className="text-blue-primary/60" />
                            {course.hours} Hours
                        </div>
                    </div>

                    <p className="text-[13px] font-semibold text-slate-500 leading-relaxed line-clamp-2">
                        Comprehensive curriculum designed by AIR toppers and specialized subject matter experts.
                    </p>
                </div>

                {/* Footer Section */}
                <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2.5">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center overflow-hidden shadow-sm">
                                    <Icon name="UserIcon" size={14} className="text-slate-400" />
                                </div>
                            ))}
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{course.students} Enrolled</p>
                    </div>

                    <MagneticButton>
                        <button
                            onClick={() => onEnroll(course)}
                            className={cn("px-6 py-3.5 rounded-2xl text-white font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-all flex items-center gap-3 bg-gradient-to-r group/btn", accentColor)}
                        >
                            Enroll Now
                            <Icon name="ArrowRightIcon" size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </MagneticButton>
                </div>
            </div>

            {/* Subtle Hover Background Decoration */}
            <div className={cn("absolute -bottom-20 -right-20 w-64 h-64 opacity-0 group-hover:opacity-10 rounded-full blur-[60px] transition-opacity duration-700 bg-gradient-to-br", accentColor)} />
        </motion.div>
    );
}

function FloatingShape({ icon, size = 40, top, left, delay = 0 }: any) {
    return (
        <motion.div
            initial={{ y: 0 }}
            animate={{ y: [0, -30, 0], rotate: [0, 15, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
            className="absolute z-0 pointer-events-none opacity-[0.1]"
            style={{ top, left }}
        >
            <Icon name={icon} size={size} className="text-white" />
        </motion.div>
    );
}

function MagneticButton({ children, className }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current!.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
    };

    const reset = () => setPosition({ x: 0, y: 0 });

    const { x, y } = position;

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

function CheckoutModal({ isOpen, onClose, data, onPaymentComplete }: { isOpen: boolean; onClose: () => void; data: any; onPaymentComplete: () => void }) {
    const [step, setStep] = useState<'checkout' | 'processing'>('checkout');

    useEffect(() => {
        if (!isOpen) setStep('checkout');
    }, [isOpen]);

    const handlePayment = () => {
        setStep('processing');
        setTimeout(() => {
            onPaymentComplete();
        }, 2000);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020817]/60 backdrop-blur-md"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="relative max-w-md w-full bg-white rounded-[2.5rem] overflow-hidden shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {step === 'checkout' ? (
                        <div className="p-10 space-y-8">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-[1000] text-navy-dark tracking-tight">Checkout</h2>
                                <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">Complete your enrollment</p>
                            </div>

                            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 space-y-4">
                                <div className="flex justify-between items-center text-sm font-black text-slate-400 uppercase tracking-widest">
                                    <span>Selected Item</span>
                                    <span>Price</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-black text-navy-dark text-lg">{data?.title || data?.name}</span>
                                    <span className="font-[1000] text-blue-primary text-xl">{data?.price}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-center">Secure Payment Options</p>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="p-4 border-2 border-blue-primary/10 rounded-2xl flex items-center justify-center bg-blue-50/50">
                                        <div className="text-[10px] font-black text-blue-primary uppercase tracking-widest">Credit Card</div>
                                    </div>
                                    <div className="p-4 border-2 border-slate-100 rounded-2xl flex items-center justify-center hover:border-blue-primary/30 transition-colors cursor-pointer text-slate-400">
                                        <div className="text-[10px] font-black uppercase tracking-widest">UPI / QR</div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <MagneticButton>
                                    <button
                                        onClick={handlePayment}
                                        className="w-full py-5 bg-navy-dark text-white rounded-2xl font-[1000] text-xs uppercase tracking-[0.3em] shadow-xl hover:bg-black transition-all flex items-center justify-center gap-3"
                                    >
                                        Authorize Payment {data?.price}
                                        <Icon name="LockClosedIcon" size={14} />
                                    </button>
                                </MagneticButton>
                                <button onClick={onClose} className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-navy-dark transition-colors">
                                    Cancel Transaction
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="p-20 flex flex-col items-center justify-center text-center space-y-8">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                className="w-16 h-16 border-4 border-blue-primary border-t-transparent rounded-full shadow-lg shadow-blue-500/20"
                            />
                            <div className="space-y-2">
                                <h3 className="text-2xl font-[1000] text-navy-dark tracking-tight">Processing Payment</h3>
                                <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em] animate-pulse">Contacting Banking Registry...</p>
                            </div>
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

function SuccessModal({ isOpen, onClose, data }: { isOpen: boolean; onClose: () => void; data: any }) {
    const router = useRouter();
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#020817]/80 backdrop-blur-xl"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 30, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.9, y: 30, opacity: 0 }}
                    className="relative max-w-lg w-full bg-white rounded-[3.5rem] p-12 overflow-hidden shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                    </div>

                    <div className="relative z-10 text-center space-y-8">
                        {/* Success Icon */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                            className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-[0_20px_40px_rgba(34,197,94,0.3)]"
                        >
                            <Icon name="CheckIcon" size={48} className="text-white" />
                        </motion.div>

                        <div className="space-y-4">
                            <h2 className="text-4xl font-[1000] text-navy-dark tracking-tight">Enrollment Complete!</h2>
                            <p className="text-slate-500 font-semibold px-4 lead">
                                Payment verified. You now have full access to <span className="text-blue-primary font-black">{data?.title || data?.name}</span>.
                            </p>
                        </div>

                        {/* Order Confirmation Card */}
                        <div className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100 flex flex-col gap-4">
                            <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-slate-400">
                                <span>Item</span>
                                <span>Status</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-black text-navy-dark text-lg whitespace-nowrap overflow-hidden text-ellipsis mr-4">
                                    {data?.title || data?.name}
                                </span>
                                <span className="px-3 py-1 bg-blue-primary/10 text-blue-primary rounded-full text-[10px] font-black uppercase border border-blue-primary/20">
                                    UNLOCKED
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4 pt-4">
                            <MagneticButton>
                                <button
                                    onClick={() => router.push(`/learn/${data?.id || 'default'}`)}
                                    className="w-full py-5 bg-blue-primary rounded-2xl text-white font-[1000] text-xs uppercase tracking-[0.3em] shadow-xl hover:shadow-blue-500/30 transition-all"
                                >
                                    Start Learning Now
                                </button>
                            </MagneticButton>
                            <button
                                onClick={onClose}
                                className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-navy-dark transition-colors"
                            >
                                Dismiss
                            </button>
                        </div>
                    </div>

                    {/* Confetti-like shapes */}
                    <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-blue-primary/40 animate-pulse" />
                    <div className="absolute bottom-20 right-10 w-6 h-6 rounded-full bg-amber-400/40 animate-bounce" />
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

function SectionHeader({ title, subtitle, className }: { title: React.ReactNode; subtitle: string; className?: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <div ref={ref} className={cn("space-y-4", className)}>
            <motion.h2
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl font-[1000] text-navy-dark leading-tight"
            >
                {title}
            </motion.h2>
            <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-sm font-black text-blue-primary/60 uppercase tracking-[0.4em]"
            >
                {subtitle}
            </motion.p>
        </div>
    );
}

export default function CoursesPage() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [isAnnual, setIsAnnual] = useState(false);
    const [enrollmentData, setEnrollmentData] = useState<any>(null);
    const [isPaid, setIsPaid] = useState(false);

    const handleEnroll = (data: any) => {
        setEnrollmentData(data);
        setIsPaid(false);
    };

    // Parallax logic for Hero
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 80, damping: 25 });
    const springY = useSpring(mouseY, { stiffness: 80, damping: 25 });
    const rotateX = useTransform(springY, [-400, 400], [8, -8]);
    const rotateY = useTransform(springX, [-400, 400], [-8, 8]);

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
    };

    const { scrollYProgress } = useScroll();
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

    return (
        <div className="bg-[#f8fafc] min-h-screen text-navy-dark overflow-x-hidden">
            <PremiumHeader />
            <div className="h-24" />

            <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-32">

                {/* ─── INNOVATIVE HERO ─── */}
                <motion.section
                    onMouseMove={handleMouseMove}
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                    className="relative group h-[70vh] flex items-center justify-center bg-gradient-to-br from-[#020817] via-[#0f172a] to-[#1e293b] rounded-[3.5rem] p-12 overflow-hidden shadow-[0_40px_100px_-20px_rgba(2,8,23,0.6)]"
                >
                    {/* Animated Background Mesh */}
                    <div className="absolute inset-0 z-0">
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.15, 0.3, 0.15],
                                rotate: [0, 90, 180, 270, 0]
                            }}
                            transition={{ duration: 30, repeat: Infinity }}
                            className="absolute -top-1/2 -right-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,transparent_60%)]"
                        />
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
                    </div>

                    <FloatingShape icon="AcademicCapIcon" top="15%" left="8%" size={120} delay={0} />
                    <FloatingShape icon="RocketLaunchIcon" top="70%" left="85%" size={90} delay={1} />
                    <FloatingShape icon="StarIcon" top="25%" left="80%" size={60} delay={2} />

                    <div className="relative z-10 text-center space-y-10 max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <span className="px-6 py-2.5 bg-white/5 backdrop-blur-3xl border border-white/10 text-blue-bright text-[11px] font-[1000] rounded-full uppercase tracking-[0.4em] shadow-2xl">
                                ✨ The Future of Learning
                            </span>
                        </motion.div>

                        <h1 className="text-6xl md:text-9xl font-[1000] text-white leading-[0.85] tracking-tighter" style={{ transform: "translateZ(100px)" }}>
                            Master Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-bright via-indigo-400 to-purple-400 italic">Ambition</span>.
                        </h1>

                        <p className="text-slate-400 font-bold text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto" style={{ transform: "translateZ(50px)" }}>
                            Dive into a world of structured knowledge, AI insights, and competitive excellence.
                        </p>

                        <motion.div style={{ transform: "translateZ(80px)" }} className="flex flex-wrap justify-center gap-6 pt-4">
                            <MagneticButton>
                                <button className="px-10 py-5 bg-blue-primary text-white rounded-2xl font-[1000] text-sm uppercase tracking-widest shadow-[0_20px_40px_-10px_rgba(26,115,232,0.5)] hover:scale-105 transition-all">
                                    Start Journey
                                </button>
                            </MagneticButton>
                            <button className="px-10 py-5 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-2xl font-[1000] text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                                Watch Preview
                            </button>
                        </motion.div>
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    >
                        <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">Explore</span>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-px h-10 bg-gradient-to-b from-blue-primary to-transparent"
                        />
                    </motion.div>
                </motion.section>

                {/* ─── INTERACTIVE CATEGORIES ─── */}
                <section className="space-y-16">
                    <SectionHeader title={<>Explore <span className="text-blue-primary italic">Verticals</span></>} subtitle="Pick your target expertise" />

                    <div className="flex flex-wrap items-center justify-center gap-4 bg-blue-pale/30 backdrop-blur-2xl p-3 rounded-[2.5rem] border border-blue-50/50 shadow-inner max-w-4xl mx-auto">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={cn(
                                    "px-8 py-4 rounded-[1.75rem] flex items-center gap-3 transition-all duration-700 font-[1000] text-sm relative group/tab overflow-hidden",
                                    activeCategory === cat.id
                                        ? "bg-navy-dark text-white shadow-2xl scale-110"
                                        : "text-navy-light/50 hover:text-navy-dark hover:bg-white shadow-sm"
                                )}
                            >
                                {activeCategory === cat.id && (
                                    <motion.div layoutId="tab-bg" className="absolute inset-0 bg-navy-dark z-0" />
                                )}
                                <span className="relative z-10 flex items-center gap-3 uppercase tracking-wider">
                                    <Icon name={cat.icon} size={18} />
                                    {cat.label}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        <AnimatePresence mode="popLayout">
                            {courseCatalog
                                .filter(c => activeCategory === "all" || c.category === activeCategory)
                                .map((course, idx) => (
                                    <CourseCard key={course.id} course={course} idx={idx} onEnroll={handleEnroll} />
                                ))}
                        </AnimatePresence>
                    </div>
                </section>

                {/* ─── MISSION PACKAGES ─── */}
                <section className="space-y-24 py-10 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-primary/5 rounded-full blur-[120px] pointer-events-none" />

                    <div className="text-center space-y-12 relative z-10">
                        <SectionHeader title={<>Mission <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-primary to-blue-600">Packages</span></>} subtitle="Invest in your future" className="items-center" />

                        <div className="flex items-center justify-center">
                            <div className="bg-white/80 backdrop-blur-3xl border border-slate-200/50 p-2 rounded-[2.5rem] flex items-center gap-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)]">
                                <button
                                    onClick={() => setIsAnnual(false)}
                                    className={cn(
                                        "px-10 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-500",
                                        !isAnnual ? "bg-navy-dark text-white shadow-2xl scale-105" : "text-slate-400 hover:text-navy-dark"
                                    )}
                                >
                                    Monthly
                                </button>
                                <button
                                    onClick={() => setIsAnnual(true)}
                                    className={cn(
                                        "px-10 py-4 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-500 flex items-center gap-3",
                                        isAnnual ? "bg-navy-dark text-white shadow-2xl scale-105" : "text-slate-400 hover:text-navy-dark"
                                    )}
                                >
                                    Annual
                                    <span className="text-[9px] bg-green-500/10 text-green-600 px-3 py-1 rounded-full border border-green-500/20 font-black">SAVE 40%</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 items-stretch">
                        {plans(isAnnual).map((plan, idx) => (
                            <motion.div
                                key={plan.id}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    type: "spring",
                                    stiffness: 80,
                                    damping: 25,
                                    delay: idx * 0.1
                                }}
                                whileHover={{ y: -10 }}
                                className={cn(
                                    "group relative rounded-[2.5rem] p-8 flex flex-col transition-all duration-500 h-full border overflow-hidden",
                                    plan.recommended
                                        ? "bg-[#020617] text-white shadow-[0_40px_80px_-15px_rgba(30,58,138,0.3)] border-blue-500/30 ring-1 ring-blue-500/10"
                                        : "bg-white text-navy-dark border-slate-200 shadow-sm hover:shadow-xl"
                                )}
                            >
                                {/* Glow Accent for Recommended */}
                                {plan.recommended && (
                                    <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px] -mr-24 -mt-24" />
                                )}

                                {plan.recommended && (
                                    <div className="absolute top-6 right-6">
                                        <div className="bg-blue-primary text-white text-[9px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-2 border border-white/10 animate-pulse">
                                            <Icon name="SparklesIcon" size={12} className="fill-white" />
                                            Most Popular
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-6 relative z-10 flex flex-col h-full">
                                    <div className="space-y-4">
                                        <div className={cn(
                                            "w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg ring-4 ring-white/5 transition-transform duration-500 group-hover:rotate-6",
                                            plan.recommended ? "bg-blue-primary shadow-blue-500/20" : "bg-slate-50 shadow-slate-200/50"
                                        )}>
                                            <Icon name={plan.icon} size={24} className={plan.recommended ? "text-white" : "text-blue-primary"} />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black tracking-tight">{plan.name}</h3>
                                            <p className={cn("text-[10px] font-bold uppercase tracking-widest mt-1 opacity-60", plan.recommended ? "text-blue-bright" : "text-blue-primary")}>
                                                {plan.tag}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex items-baseline gap-2">
                                            <AnimatePresence mode="wait">
                                                <motion.span
                                                    key={plan.price}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    className="text-4xl font-black tracking-tighter"
                                                >
                                                    {plan.price}
                                                </motion.span>
                                            </AnimatePresence>
                                            <span className="text-xs font-bold opacity-40">/ {plan.duration}</span>
                                        </div>
                                        <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                                            Just {(parseInt(plan.price.replace(/[^0-9]/g, "")) / (plan.duration.includes("12") ? 365 : 180)).toFixed(1)} / Per Day
                                        </p>
                                    </div>

                                    <div className="h-px bg-current opacity-10 w-full" />

                                    <ul className="space-y-4 flex-1">
                                        {plan.features.map((f, i) => (
                                            <li key={i} className="flex items-start gap-3 group/item text-[13px]">
                                                <div className={cn(
                                                    "w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                                                    plan.recommended ? "bg-blue-primary/20 text-blue-bright" : "bg-blue-50 text-blue-primary"
                                                )}>
                                                    <Icon name="CheckIcon" size={12} />
                                                </div>
                                                <span className={cn("font-medium", plan.recommended ? "text-slate-400" : "text-slate-600")}>
                                                    {f}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>

                                    <MagneticButton className="mt-8">
                                        <button
                                            onClick={() => handleEnroll(plan)}
                                            className={cn(
                                                "w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl group/btn overflow-hidden relative",
                                                plan.recommended
                                                    ? "bg-blue-primary text-white hover:shadow-blue-500/40"
                                                    : "bg-[#020617] text-white hover:bg-black"
                                            )}
                                        >
                                            <span className="relative z-10 flex items-center justify-center gap-2">
                                                Commit Now
                                                <Icon name="ArrowRightIcon" size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                            </span>
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                        </button>
                                    </MagneticButton>

                                    <div className={cn(
                                        "absolute -bottom-6 -right-6 text-[12rem] font-[1000] leading-none select-none pointer-events-none opacity-[0.03] transition-transform duration-1000 group-hover:scale-110",
                                        plan.recommended ? "text-white" : "text-blue-primary"
                                    )}>
                                        {plan.name.charAt(0)}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ─── FLOATING SOCIAL PROOF ─── */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative bg-white border border-blue-50 rounded-[4rem] p-16 overflow-hidden shadow-premium text-center"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.05)_0%,transparent_50%)]" />
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-16">
                        <div className="space-y-3">
                            <motion.p whileInView={{ scale: [1, 1.2, 1] }} className="text-6xl font-[1000] text-navy-dark tracking-tighter">4.9<span className="text-blue-primary font-black">/5</span></motion.p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Global Rating</p>
                        </div>
                        <div className="space-y-3 px-16 border-x border-blue-50/50">
                            <motion.p whileInView={{ scale: [1, 1.2, 1] }} className="text-6xl font-[1000] text-navy-dark tracking-tighter">2.4<span className="text-blue-primary font-black">L+</span></motion.p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Active Users</p>
                        </div>
                        <div className="space-y-3">
                            <motion.p whileInView={{ scale: [1, 1.2, 1] }} className="text-6xl font-[1000] text-navy-dark tracking-tighter">98<span className="text-blue-primary font-black">%</span></motion.p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Success Score</p>
                        </div>
                    </div>
                </motion.div>
            </main>

            <CheckoutModal
                isOpen={!!enrollmentData && !isPaid}
                onClose={() => setEnrollmentData(null)}
                data={enrollmentData}
                onPaymentComplete={() => setIsPaid(true)}
            />

            <SuccessModal
                isOpen={!!enrollmentData && isPaid}
                onClose={() => {
                    setEnrollmentData(null);
                    setIsPaid(false);
                }}
                data={enrollmentData}
            />

            <Footer />
        </div>
    );
}
