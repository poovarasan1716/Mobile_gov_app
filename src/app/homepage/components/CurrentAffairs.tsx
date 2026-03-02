"use client";

import React from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";

const headlines = [
    "New Foreign Policy Directive released for South-Asia relations",
    "RBI maintains status quo on repo rates in latest MPC meet",
    "Landmark judgement on Privacy Rights by the Constitutional Bench",
    "India's space sector projected to reach $13 Billion by 2025",
    "Environment Ministry launches 'Green Mission 2.0' for wetlands",
];

export default function CurrentAffairsTicker() {
    return (
        <div className="bg-navy-dark py-3 border-y border-white/5 relative z-40 overflow-hidden">
            <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-teal-primary/20 border border-teal-primary/30 shrink-0">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-primary"></span>
                    </span>
                    <span className="text-[10px] font-800 text-teal-primary uppercase tracking-widest">Live Updates</span>
                </div>

                <div className="flex-1 overflow-hidden">
                    <motion.div
                        animate={{ x: [0, -1000] }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="flex whitespace-nowrap gap-12"
                    >
                        {[...headlines, ...headlines].map((text, i) => (
                            <div key={i} className="flex items-center gap-2 group cursor-pointer">
                                <span className="text-sm font-600 text-slate-300 group-hover:text-white transition-colors">
                                    {text}
                                </span>
                                <Icon name="ArrowRightIcon" size={12} className="text-teal-primary/50 group-hover:text-teal-primary" />
                            </div>
                        ))}
                    </motion.div>
                </div>

                <button className="flex items-center gap-2 text-[10px] font-800 text-slate-400 hover:text-white transition-colors uppercase tracking-widest shrink-0 border-l border-white/10 pl-4 ml-4">
                    View All <Icon name="NewspaperIcon" size={12} />
                </button>
            </div>
        </div>
    );
}
