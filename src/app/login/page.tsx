"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { login, signup, isAuthenticated, isLoading } = useAuth();

    const [isSignUp, setIsSignUp] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (searchParams.get("mode") === "signup") {
            setIsSignUp(true);
        }
    }, [searchParams]);

    useEffect(() => {
        if (!isLoading && isAuthenticated) {
            router.replace("/homepage");
        }
    }, [isAuthenticated, isLoading, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please fill in all required fields.");
            return;
        }
        if (isSignUp && !name) {
            setError("Please enter your full name.");
            return;
        }

        setSubmitting(true);
        try {
            let success: boolean;
            if (isSignUp) {
                success = await signup(name, email, password);
            } else {
                success = await login(email, password);
            }
            if (success) {
                router.replace("/homepage");
            }
        } catch {
            setError("Authentication logic failure. Please retry.");
        }
        setSubmitting(false);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-navy-dark flex items-center justify-center">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-blue-primary/20 border-t-blue-primary rounded-full animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Icon name="AcademicCapIcon" size={24} className="text-blue-bright animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    if (isAuthenticated) return null;

    return (
        <div className="min-h-screen bg-navy-dark flex overflow-hidden font-sans">
            {/* ─── BACKGROUND DECOR ─── */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-primary/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-bright/10 rounded-full blur-[150px]" />
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
            </div>

            {/* ─── LEFT BRANDING PANEL (HIDDEN ON MOBILE) ─── */}
            <div className="hidden lg:flex flex-1 items-center justify-center relative p-20 z-10 border-r border-white/5">
                <div className="max-w-lg space-y-12">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <Link href="/" className="flex items-center gap-4 mb-16 group">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center shadow-2xl shadow-blue-primary/40 group-hover:scale-110 transition-all duration-500">
                                <Icon name="AcademicCapIcon" size={30} className="text-white" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-3xl font-[1000] tracking-tighter text-white italic leading-none">KALAM <span className="text-blue-primary">HUB</span></span>
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mt-1">Strategic Portal</span>
                            </div>
                        </Link>

                        <h1 className="text-5xl font-[1000] text-white tracking-tighter leading-[1.05] mb-8 italic uppercase">
                            Initialize Your <br />
                            <span className="text-blue-primary">Mission SUCCESS</span>
                        </h1>
                        <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-md">
                            Join the elite grid of 2.4 Lakh+ aspirants. Experience real-time simulations, neural-AI tutoring, and predictive analytics.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-6">
                        {[
                            { label: "Elite Selections", val: "847+", color: "text-blue-bright" },
                            { label: "Active Simulations", val: "10K+", color: "text-blue-primary" },
                            { label: "Real-time Analytics", val: "24/7", color: "text-emerald-400" },
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + (i * 0.1), duration: 0.6 }}
                                className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-3xl group hover:border-blue-primary/50 transition-all"
                            >
                                <div className="text-center min-w-[80px]">
                                    <span className={cn("text-3xl font-[1000] tracking-tighter truncate", stat.color)}>{stat.val}</span>
                                </div>
                                <div className="h-10 w-px bg-white/10" />
                                <span className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ─── RIGHT FORM PANEL ─── */}
            <div className="flex-1 flex items-center justify-center p-6 relative z-10 bg-navy-dark/40 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    {/* Mobile Branding */}
                    <div className="flex lg:hidden flex-col items-center mb-12">
                        <div className="w-16 h-16 rounded-2xl bg-blue-primary flex items-center justify-center mb-4 shadow-2xl shadow-blue-primary/40">
                            <Icon name="AcademicCapIcon" size={32} className="text-white" />
                        </div>
                        <h2 className="text-3xl font-[1000] text-white tracking-tighter italic uppercase underline decoration-blue-primary decoration-4 underline-offset-8">KALAM HUB</h2>
                    </div>

                    <div className="bg-white/[0.03] border border-white/10 backdrop-blur-3xl rounded-[2.5rem] p-8 md:p-10 shadow-3xl relative overflow-hidden group">
                        {/* Interactive Scanner Effect */}
                        <motion.div
                            animate={{ y: [0, 400, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                            className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-primary to-transparent opacity-20 pointer-events-none"
                        />

                        {/* Toggle Container */}
                        <div className="flex bg-white/5 rounded-2xl p-1 mb-10 border border-white/5 relative z-10">
                            <button
                                onClick={() => setIsSignUp(false)}
                                className={cn(
                                    "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 relative z-20",
                                    !isSignUp ? "bg-blue-primary text-white shadow-xl shadow-blue-primary/30" : "text-slate-500 hover:text-white"
                                )}
                            >
                                Security Access
                            </button>
                            <button
                                onClick={() => setIsSignUp(true)}
                                className={cn(
                                    "flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 relative z-20",
                                    isSignUp ? "bg-blue-primary text-white shadow-xl shadow-blue-primary/30" : "text-slate-500 hover:text-white"
                                )}
                            >
                                New Induction
                            </button>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={isSignUp ? "induction" : "access"}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="relative z-10"
                            >
                                <div className="mb-8">
                                    <h2 className="text-3xl font-[1000] text-white tracking-tighter italic uppercase leading-tight">
                                        {isSignUp ? "Begin Induction" : "Authenticate Trace"}
                                    </h2>
                                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">
                                        {isSignUp ? "Strategic Onboarding Initiated" : "Portal Synchronization Awaited"}
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {isSignUp && (
                                        <div className="space-y-2">
                                            <label className="text-[9px] font-black text-blue-primary uppercase tracking-[0.3em] ml-1">Full Identity Name</label>
                                            <div className="relative group/field">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/field:text-blue-primary transition-colors">
                                                    <Icon name="UserIcon" size={16} />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="Enter Full Name"
                                                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-4 ring-blue-primary/10 focus:border-blue-primary transition-all text-xs font-bold uppercase tracking-widest"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-blue-primary uppercase tracking-[0.3em] ml-1">Communication Uplink</label>
                                        <div className="relative group/field">
                                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/field:text-blue-primary transition-colors">
                                                <Icon name="EnvelopeIcon" size={16} />
                                            </div>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="you@grid.com"
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-4 ring-blue-primary/10 focus:border-blue-primary transition-all text-xs font-bold uppercase tracking-widest"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[9px] font-black text-blue-primary uppercase tracking-[0.3em] ml-1">Secure Cipher Key</label>
                                        <div className="relative group/field">
                                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/field:text-blue-primary transition-colors">
                                                <Icon name="LockClosedIcon" size={16} />
                                            </div>
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="••••••••"
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-12 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-4 ring-blue-primary/10 focus:border-blue-primary transition-all text-xs font-bold uppercase tracking-widest"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-primary transition-colors"
                                            >
                                                <Icon name={showPassword ? "EyeSlashIcon" : "EyeIcon"} size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    {error && (
                                        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-3">
                                            <Icon name="ShieldExclamationIcon" size={16} className="text-red-400 shrink-0" />
                                            <span className="text-[9px] font-black text-red-400 uppercase tracking-widest leading-tight">{error}</span>
                                        </motion.div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full flex items-center justify-center gap-3 py-5 bg-blue-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] shadow-[0_20px_40px_-15px_rgba(26,115,232,0.4)] hover:bg-blue-bright hover:-translate-y-1 transition-all disabled:opacity-50 disabled:translate-y-0 group"
                                    >
                                        {submitting ? (
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                {isSignUp ? "Initialize Induction" : "Authenticate Link"}
                                                <Icon name="BoltIcon" size={14} className="group-hover:text-amber-400 transition-colors" />
                                            </>
                                        )}
                                    </button>
                                </form>

                                {/* Divider */}
                                <div className="flex items-center gap-4 my-8">
                                    <div className="flex-1 h-px bg-white/5" />
                                    <span className="text-[8px] text-slate-500 font-black uppercase tracking-[0.3em]">Alternate Sync</span>
                                    <div className="flex-1 h-px bg-white/5" />
                                </div>

                                {/* Social */}
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            await login("demo@govexam.in", "demo");
                                            router.replace("/homepage");
                                        }}
                                        className="flex items-center justify-center gap-2 py-4 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black text-slate-400 uppercase tracking-widest hover:bg-white/10 hover:border-blue-primary/30 transition-all"
                                    >
                                        GOOGLE GRID
                                    </button>
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            await login("demo@govexam.in", "demo");
                                            router.replace("/homepage");
                                        }}
                                        className="flex items-center justify-center gap-2 py-4 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black text-slate-400 uppercase tracking-widest hover:bg-white/10 hover:border-blue-primary/30 transition-all"
                                    >
                                        MOBILE LINK
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <p className="text-center text-slate-600 text-[8px] font-bold uppercase tracking-widest mt-10">
                            Subject to Elite Command Protocols & Global Privacy Grid.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-navy-dark flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-blue-primary/20 border-t-blue-primary rounded-full animate-spin" />
                </div>
            }
        >
            <LoginForm />
        </Suspense>
    );
}
