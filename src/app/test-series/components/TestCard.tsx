"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import { cn } from "@/lib/utils";

export interface TestData {
  id: string;
  title: string;
  subtitle: string;
  category: "prelims" | "mains" | "optional";
  difficulty: "Foundation" | "Intermediate" | "Advanced";
  questions: number;
  duration: number; // minutes
  attempts: number;
  avgScore: number;
  maxScore: number;
  isNew?: boolean;
  isLive?: boolean;
  isFree?: boolean;
  subjects: string[];
  scheduledAt?: string;
  userAttempted?: boolean;
  userScore?: number;
  userRank?: number;
}

interface TestCardProps {
  test: TestData;
}

const difficultyConfig = {
  Foundation: { badge: "badge-green", label: "Fundamental" },
  Intermediate: { badge: "badge-amber", label: "Standard" },
  Advanced: { badge: "badge-navy", label: "Elite" },
};

function CountdownTimer({ scheduledAt }: { scheduledAt: string }) {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = new Date(scheduledAt).getTime();
    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [scheduledAt]);

  return (
    <div className="flex items-center gap-2 text-[11px] font-900 text-teal-primary uppercase tracking-widest bg-teal-pale px-3 py-1.5 rounded-lg border border-teal-primary/10">
      <Icon name="ClockIcon" size={14} />
      <span>
        LIVE IN {String(timeLeft.h).padStart(2, "0")}:{String(timeLeft.m).padStart(2, "0")}:{String(timeLeft.s).padStart(2, "0")}
      </span>
    </div>
  );
}

export default function TestCard({ test }: TestCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="group relative flex flex-col h-full bg-white border border-slate-200 rounded-xl p-4 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-teal-primary/5 rounded-full blur-[60px] -translate-x-1/2 -translate-y-1/2 group-hover:bg-teal-primary/10 transition-colors" />

      {/* Header Badge Row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-wrap gap-2.5">
          <span className={cn("badge-base", difficultyConfig[test.difficulty].badge)}>
            {difficultyConfig[test.difficulty].label}
          </span>
          {test.isFree && (
            <span className="px-3 py-1 bg-teal-primary text-white text-[9px] font-900 rounded-lg uppercase tracking-widest shadow-lg shadow-teal-primary/20">
              Free Assess
            </span>
          )}
        </div>
        {test.isNew && (
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-brand opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-brand"></span>
          </span>
        )}
      </div>

      {/* Identity & Descriptor */}
      <div className="flex-1 mb-4">
        <h3 className="text-base md:text-lg font-900 text-navy-dark leading-tight tracking-tighter mb-1.5 group-hover:text-teal-primary transition-colors">
          {test.title}
        </h3>
        <p className="text-sm text-slate-500 font-500 leading-relaxed border-l-2 border-cream-dark pl-3 py-0.5">
          {test.subtitle}
        </p>
      </div>

      {/* Scientific Metrics Matrix */}
      <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-4 py-4 border-y border-cream-dark/50">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-slate-400">
            <Icon name="DocumentTextIcon" size={16} />
            <span className="text-xs font-900 uppercase tracking-[0.2em] leading-none">Items</span>
          </div>
          <p className="text-base font-900 text-navy-dark tracking-tighter">{test.questions} <span className="text-xs text-slate-400 font-600">Qs.</span></p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-slate-400">
            <Icon name="ClockIcon" size={16} />
            <span className="text-xs font-900 uppercase tracking-[0.2em] leading-none">Duration</span>
          </div>
          <p className="text-base font-900 text-navy-dark tracking-tighter">{test.duration} <span className="text-xs text-slate-400 font-600">Min.</span></p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-slate-400">
            <Icon name="UsersIcon" size={16} />
            <span className="text-xs font-900 uppercase tracking-[0.2em] leading-none">Pool Size</span>
          </div>
          <p className="text-base font-900 text-navy-dark tracking-tighter">{(test.attempts / 1000).toFixed(1)} <span className="text-xs text-slate-400 font-600">K+ Attempt</span></p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-slate-400">
            <Icon name="StarIcon" size={16} />
            <span className="text-xs font-900 uppercase tracking-[0.2em] leading-none">Success Avg.</span>
          </div>
          <p className="text-base font-900 text-teal-primary tracking-tighter">{test.avgScore}<span className="text-xs text-slate-400 font-600">/{test.maxScore}</span></p>
        </div>
      </div>

      {/* User Status / Progress Case */}
      {test.userAttempted ? (
        <div className="mb-4 p-4 rounded-xl bg-navy-dark shadow-xl relative overflow-hidden group/case">
          <div className="absolute top-0 right-0 w-24 h-24 bg-teal-primary/10 rounded-full blur-2xl group-hover/case:scale-150 transition-transform duration-700" />
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-900 text-teal-primary uppercase tracking-[0.2em]">Verified Mastery</span>
              <span className="text-xl font-900 text-white tracking-tighter">{test.userScore}<span className="text-xs text-slate-500">/{test.maxScore}</span></span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden shadow-inner mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(test.userScore! / test.maxScore) * 100}%` }}
                className="h-full bg-teal-primary shadow-[0_0_15px_rgba(20,184,166,0.6)]"
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-900 text-slate-400 uppercase tracking-widest">
              <Icon name="TrophyIcon" size={14} className="text-amber-brand" />
              Global Rank: <span className="text-white">#{test.userRank?.toLocaleString()}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {test.subjects.slice(0, 3).map(s => (
            <span key={s} className="px-3 py-1.5 bg-cream-dark/40 text-slate-500 rounded-xl text-xs font-900 uppercase tracking-wider">
              {s}
            </span>
          ))}
        </div>
      )}

      {/* Action Footer Zone */}
      <div className="mt-auto pt-4 border-t border-cream-dark/50 flex items-center justify-between gap-3">
        {test.scheduledAt ? (
          <CountdownTimer scheduledAt={test.scheduledAt} />
        ) : (
          <div className="flex items-center gap-2 text-slate-400">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-[10px] font-900 uppercase tracking-widest">Instant Access</span>
          </div>
        )}

        <button
          className={cn(
            "relative px-5 py-2.5 rounded-xl text-sm font-900 uppercase tracking-[0.15em] transition-all duration-300 transform group/btn active:scale-95",
            test.userAttempted
              ? "bg-navy-dark text-white hover:bg-navy-light shadow-xl"
              : "bg-teal-primary text-white hover:bg-teal-600 shadow-glow"
          )}
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            {test.userAttempted ? "Resume Case" : "Initialize Case"}
            <Icon name="ArrowRightIcon" size={14} className="group-hover/btn:translate-x-2 transition-transform" />
          </span>
        </button>
      </div>
    </article>
  );
}