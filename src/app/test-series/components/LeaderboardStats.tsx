"use client";

import React from "react";
import AppImage from "@/components/ui/AppImage";
import Icon from "@/components/ui/AppIcon";
import { cn } from "@/lib/utils";

const toppers = [
  {
    rank: 1,
    name: "Arjun Mehta",
    batch: "GS Foundation 2024",
    city: "New Delhi",
    score: 192,
    maxScore: 200,
    tests: 34,
    streak: 28,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun",
    badge: "🥇",
    verified: true,
  },
  {
    rank: 2,
    name: "Sneha Iyer",
    batch: "Mains Batch 2024",
    city: "Chennai",
    score: 188,
    maxScore: 200,
    tests: 31,
    streak: 22,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha",
    badge: "🥈",
    verified: true,
  },
  {
    rank: 3,
    name: "Rohan Gupta",
    batch: "Prelims Intensive",
    city: "Kolkata",
    score: 185,
    maxScore: 200,
    tests: 29,
    streak: 19,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan",
    badge: "🥉",
    verified: true,
  },
];

export default function LeaderboardStrip() {
  return (
    <div className="bg-white border border-cream-dark rounded-[2.5rem] p-8 shadow-premium relative overflow-hidden">
      {/* Decorative pulse at the top */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-teal-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="flex items-center justify-between mb-8 relative z-10">
        <div>
          <span className="badge-teal mb-2 inline-block shadow-sm">Verified Ranking</span>
          <h2 className="text-2xl font-900 text-navy-dark tracking-tight">Active Leaderboard</h2>
        </div>
        <div className="flex items-center gap-2 text-[9px] font-900 text-teal-primary uppercase tracking-[0.2em] bg-teal-pale/50 px-3 py-1.5 rounded-full border border-teal-primary/10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-primary"></span>
          </span>
          Live Sync
        </div>
      </div>

      <div className="space-y-5 mb-10 relative z-10">
        {toppers.map((t) => (
          <div
            key={t.rank}
            className="group flex items-center justify-between p-5 rounded-[2rem] bg-cream/20 border border-transparent hover:border-teal-primary/20 hover:bg-white hover:shadow-2xl transition-all duration-500"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md group-hover:scale-110 transition-transform">
                  <AppImage src={t.image} alt={t.name} width={56} height={56} />
                </div>
                <div className="absolute -top-3 -left-3 text-2xl drop-shadow-xl filter grayscale group-hover:grayscale-0 transition-all">
                  {t.badge}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <p className="font-900 text-navy-dark text-base leading-tight group-hover:text-teal-primary transition-colors">{t.name}</p>
                  {t.verified && (
                    <Icon name="CheckCircleIcon" size={14} className="text-teal-primary" title="Verified ID" />
                  )}
                </div>
                <p className="text-[10px] font-800 text-slate-400 uppercase tracking-widest leading-none mb-1.5">{t.batch}</p>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-900 text-slate-500 uppercase px-2 py-0.5 bg-cream-dark/50 rounded-md tracking-tighter">{t.city}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono font-900 text-teal-primary text-[15px] tracking-tighter mb-1">{t.score}/200</p>
              <div className="flex items-center justify-end gap-1.5">
                <span className="text-base group-hover:animate-bounce">🔥</span>
                <span className="text-[11px] font-900 text-amber-700">{t.streak}d</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Persistence / Performance Card */}
      <div className="relative z-10 pt-8 border-t border-cream-dark/50">
        <div className="bg-navy-dark rounded-[2.5rem] p-6 lg:p-8 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-teal-primary/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />

          <div className="relative z-10 text-center">
            <p className="text-teal-primary font-900 text-[10px] uppercase tracking-[0.3em] mb-4">Your Dynamic Standing</p>
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="text-center">
                <p className="text-slate-500 text-[9px] uppercase font-900 tracking-wider mb-1">Global Percentile</p>
                <p className="text-white font-900 text-2xl tracking-tighter">84.2 <span className="text-xs font-800 text-teal-primary">%</span></p>
              </div>
              <div className="h-10 w-px bg-white/10" />
              <div className="text-center">
                <p className="text-slate-500 text-[9px] uppercase font-900 tracking-wider mb-1">Mock Rank</p>
                <p className="text-white font-900 text-2xl tracking-tighter">#14,204</p>
              </div>
            </div>
            <button className="w-full btn-primary py-4 rounded-2xl text-[11px] font-900 uppercase tracking-[0.2em] group shadow-glow">
              <span className="relative z-10 flex items-center justify-center gap-3">
                Improve Performance
                <Icon name="ArrowTrendingUpIcon" size={16} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="text-center mt-8 relative z-10">
        <div className="inline-flex items-center gap-3 px-4 py-2 bg-cream-dark/30 rounded-full border border-cream-dark">
          <Icon name="ArrowPathIcon" size={12} className="text-slate-400" />
          <span className="text-[10px] font-900 text-slate-500 uppercase tracking-widest">Resets: Every Sunday 00:00 IST</span>
        </div>
      </div>
    </div>
  );
}