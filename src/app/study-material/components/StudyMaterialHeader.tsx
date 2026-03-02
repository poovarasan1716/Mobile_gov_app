"use client";

import React from "react";
import Icon from "@/components/ui/AppIcon";

interface StudyMaterialHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeSubject: string;
  onSubjectChange: (s: string) => void;
  activeType: string;
  onTypeChange: (t: string) => void;
}

const subjects = [
  { id: "all", label: "All Subjects", emoji: "📚" },
  { id: "polity", label: "Polity", emoji: "⚖️" },
  { id: "history", label: "History", emoji: "🏛️" },
  { id: "geography", label: "Geography", emoji: "🌍" },
  { id: "economics", label: "Economics", emoji: "📈" },
  { id: "science", label: "Science & Tech", emoji: "🔬" },
  { id: "environment", label: "Environment", emoji: "🌿" },
  { id: "current-affairs", label: "Current Affairs", emoji: "🗞️" },
];

const materialTypes = ["All Types", "Notes", "PYQ Papers", "NCERT Summary", "Topper Notes", "Reports"];

export default function StudyMaterialHeader({
  searchQuery,
  onSearchChange,
  activeSubject,
  onSubjectChange,
  activeType,
  onTypeChange,
}: StudyMaterialHeaderProps) {
  return (
    <div className="bg-white/90 backdrop-blur-xl border-b border-cream-dark sticky top-[80px] md:top-[96px] z-30 transition-all duration-500">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Title row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-900 text-navy-dark tracking-tight mb-2">
              Study Vault
            </h1>
            <p className="text-base md:text-lg text-slate-500 font-600">
              340+ curated GS papers · Updated for <span className="text-teal-primary">UPSC 2026</span>
            </p>
          </div>

          {/* Search - Substantial */}
          <div className="relative w-full lg:w-[450px]">
            <Icon
              name="MagnifyingGlassIcon"
              size={24}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              placeholder="Search concepts, topics, chapters..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-cream-dark/40 border-2 border-transparent focus:border-teal-primary/30 rounded-2xl pl-12 pr-6 py-4 text-base md:text-lg font-600 outline-none transition-all placeholder:text-slate-400"
              aria-label="Search study materials"
            />
          </div>
        </div>

        {/* Categories + Filters */}
        <div className="flex flex-col gap-6">
          {/* Subject Pills */}
          <div
            className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2"
            role="tablist"
          >
            {subjects.map((sub) => (
              <button
                key={sub.id}
                role="tab"
                aria-selected={activeSubject === sub.id}
                onClick={() => onSubjectChange(sub.id)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm md:text-base font-800 transition-all whitespace-nowrap shadow-sm border ${activeSubject === sub.id
                    ? "bg-navy-dark border-navy-dark text-white scale-105"
                    : "bg-white border-cream-dark text-navy-dark/60 hover:border-slate-300"
                  }`}
              >
                <span className="text-lg">{sub.emoji}</span>
                {sub.label}
              </button>
            ))}
          </div>

          {/* Type Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-900 text-slate-400 uppercase tracking-widest mr-2">Filter by Type</span>
            {materialTypes.map((type) => (
              <button
                key={type}
                onClick={() => onTypeChange(type)}
                className={`text-[10px] md:text-xs font-900 px-4 py-2 rounded-lg whitespace-nowrap uppercase tracking-wider transition-all border ${activeType === type
                    ? "bg-teal-primary border-teal-primary text-white"
                    : "bg-cream-dark/30 border-transparent text-slate-500 hover:bg-cream-dark"
                  }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}