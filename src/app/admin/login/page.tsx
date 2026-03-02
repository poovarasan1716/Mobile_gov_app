"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
    const router = useRouter();
    const [id, setId] = useState("");
    const [pin, setPin] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        // Simulated Admin Logic
        setTimeout(() => {
            if (id === "admin" && pin === "147852") {
                router.push("/admin/dashboard");
            } else {
                setError("Invalid Administrative Credentials");
                setIsLoading(false);
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#020817] flex items-center justify-center p-6 selection:bg-blue-500/30 overflow-hidden relative">
            {/* Background Decorative Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-primary/10 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-bright/10 rounded-full blur-[120px] animate-pulse [animation-delay:2s]" />
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "50px 50px" }} />

            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="w-full max-w-md relative z-10"
            >
                {/* Brand Header */}
                <div className="flex flex-col items-center mb-10">
                    <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center shadow-2xl shadow-blue-primary/40 mb-6">
                        <Icon name="ShieldCheckIcon" size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-[1000] text-white tracking-tighter text-center italic">
                        Kalam <span className="text-blue-primary">Command</span>
                    </h1>
                    <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.5em] mt-2">Administrative Access Portal</p>
                </div>

                {/* Login Form Card */}
                <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-10 shadow-3xl overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-primary to-transparent" />

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Admin Identifier</label>
                            <div className="relative group">
                                <Icon name="UserIcon" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-primary transition-colors" />
                                <input
                                    type="text"
                                    value={id}
                                    onChange={(e) => setId(e.target.value)}
                                    placeholder="Enter administrative ID"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white font-bold text-sm outline-none focus:ring-4 ring-blue-primary/10 focus:border-blue-primary/50 transition-all placeholder:text-slate-600"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security PIN</label>
                            <div className="relative group">
                                <Icon name="LockClosedIcon" size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-primary transition-colors" />
                                <input
                                    type="password"
                                    value={pin}
                                    onChange={(e) => setPin(e.target.value)}
                                    placeholder="••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white tracking-[0.8em] font-bold text-sm outline-none focus:ring-4 ring-blue-primary/10 focus:border-blue-primary/50 transition-all placeholder:text-slate-600"
                                />
                            </div>
                        </div>

                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl flex items-center gap-3"
                                >
                                    <Icon name="ExclamationTriangleIcon" size={16} className="text-red-500" />
                                    <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{error}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            disabled={isLoading}
                            className="w-full bg-blue-primary hover:bg-blue-bright text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-primary/20 transition-all flex items-center justify-center gap-3 group relative overflow-hidden"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span className="relative z-10 font-bold uppercase tracking-widest text-xs">Authorize Access</span>
                                    <Icon name="ArrowRightIcon" size={16} className="relative z-10 transition-transform group-hover:translate-x-1" />
                                </>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                        </button>
                    </form>
                </div>

                <div className="mt-8 flex justify-center gap-6">
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                        <Icon name="FingerPrintIcon" size={12} /> Biometric Failover Enabled
                    </p>
                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2">
                        <Icon name="EnvelopeIcon" size={12} /> Support Node
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
