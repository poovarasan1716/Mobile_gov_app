"use client";

import React, { useState } from "react";
import Icon from "@/components/ui/AppIcon";
import { motion } from "framer-motion";

export interface MaterialData {
  id: string;
  title: string;
  description: string;
  subject: "polity" | "history" | "geography" | "economics" | "science" | "environment" | "current-affairs";
  type: "Notes" | "PYQ Papers" | "NCERT Summary" | "Topper Notes" | "Government Reports";
  pages: number;
  downloadCount: number;
  bookmarkCount: number;
  difficulty: "Foundation" | "Intermediate" | "Advanced";
  tags: string[];
  author: string;
  updatedAt: string;
  isFeatured?: boolean;
  isNew?: boolean;
  fileSize: string;
  previewPages: number;
}

const subjectConfig: Record<string, { emoji: string; color: string; bg: string; gradient: string }> = {
  polity: { emoji: "⚖️", color: "text-blue-primary", bg: "bg-blue-pale", gradient: "from-blue-500 to-blue-700" },
  history: { emoji: "🏛️", color: "text-amber-700", bg: "bg-amber-light", gradient: "from-amber-500 to-amber-700" },
  geography: { emoji: "🌍", color: "text-green-700", bg: "bg-green-50", gradient: "from-green-500 to-green-700" },
  economics: { emoji: "📈", color: "text-indigo-700", bg: "bg-indigo-50", gradient: "from-indigo-500 to-indigo-700" },
  science: { emoji: "🔬", color: "text-purple-700", bg: "bg-purple-50", gradient: "from-purple-500 to-purple-700" },
  environment: { emoji: "🌿", color: "text-emerald-700", bg: "bg-emerald-50", gradient: "from-emerald-500 to-emerald-700" },
  "current-affairs": { emoji: "🗞️", color: "text-rose-700", bg: "bg-rose-50", gradient: "from-rose-500 to-rose-700" },
};

const difficultyColors = {
  Foundation: "bg-green-100 text-green-700",
  Intermediate: "bg-blue-100 text-blue-700",
  Advanced: "bg-coral/10 text-coral",
};

export default function MaterialCard({ material }: { material: MaterialData }) {
  const [bookmarked, setBookmarked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const subConf = subjectConfig[material.subject] || subjectConfig.polity;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white rounded-[2rem] p-6 border border-blue-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full overflow-hidden"
    >
      {/* Decorative Blob */}
      <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${subConf.gradient} opacity-[0.03] group-hover:opacity-[0.08] rounded-full transition-opacity duration-700`} />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex flex-wrap gap-2">
            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-900 uppercase tracking-tight ${difficultyColors[material.difficulty]}`}>
              {material.difficulty}
            </span>
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-900 uppercase tracking-tight bg-slate-100 text-slate-500">
              {material.type}
            </span>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setBookmarked(!bookmarked)}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${bookmarked ? "bg-amber-100 text-amber-600 shadow-lg shadow-amber-200/50" : "bg-slate-50 text-slate-400 hover:bg-amber-50 hover:text-amber-500"}`}
          >
            <Icon name="BookmarkIcon" size={16} variant={bookmarked ? "solid" : "outline"} />
          </motion.button>
        </div>

        <div className="flex gap-4 mb-4">
          <div className={`w-14 h-14 rounded-2xl ${subConf.bg} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform shadow-inner`}>
            {subConf.emoji}
          </div>
          <div className="flex-1">
            <h3 className="text-base font-[1000] text-navy-dark leading-tight group-hover:text-blue-primary transition-colors mb-2 line-clamp-2">
              {material.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {material.tags.slice(0, 2).map(tag => (
                <span key={tag} className="text-[9px] font-900 text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs font-800 text-slate-400 mb-6 leading-relaxed line-clamp-3">
          {material.description}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-50 grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Icon name="DocumentTextIcon" size={14} className="text-blue-primary" />
            <span className="text-[10px] font-900 text-slate-400 uppercase">{material.pages} Pages</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="ArrowDownTrayIcon" size={14} className="text-blue-primary" />
            <span className="text-[10px] font-900 text-slate-400 uppercase">{material.fileSize}</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-3.5 rounded-[1.25rem] bg-gradient-to-r ${subConf.gradient} text-white text-xs font-[1000] shadow-xl shadow-blue-primary/10 group-hover:shadow-blue-primary/30 flex items-center justify-center gap-2 transition-all relative overflow-hidden`}
        >
          {/* Shimmer sweep effect */}
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
          />
          <Icon name="ArrowDownTrayIcon" size={14} />
          Download PDF
        </motion.button>
      </div>
    </motion.div>
  );
}