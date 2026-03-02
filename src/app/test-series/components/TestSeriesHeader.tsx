"use client";

import React, { useState } from "react";
import Icon from "@/components/ui/AppIcon";

interface TestSeriesHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const tabs = [
  { id: "all", label: "All Tests", count: 48 },
  { id: "prelims", label: "Prelims", count: 22 },
  { id: "mains", label: "Mains GS", count: 16 },
  { id: "optional", label: "Optional", count: 10 },
];

const difficultyFilters = ["All Levels", "Foundation", "Intermediate", "Advanced"];

export default function TestSeriesHeader({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
}: TestSeriesHeaderProps) {
  const [difficulty, setDifficulty] = useState("All Levels");

  return (
    <div className="bg-white/90 backdrop-blur-xl border-b border-cream-dark sticky top-[80px] md:top-[96px] z-30 transition-all duration-500">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
        {/* Title row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-900 text-navy-dark tracking-tight mb-1">
              Test Series
            </h1>
            <p className="text-sm text-slate-500 font-600">
              48 comprehensive tests · 12,000+ questions · Updated for <span className="text-teal-primary">UPSC 2026</span>
            </p>
          </div>

          {/* Search - Substantial */}
          <div className="relative w-full lg:w-[400px]">
            <Icon
              name="MagnifyingGlassIcon"
              size={24}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              placeholder="Search mock tests..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-cream-dark/30 border-2 border-transparent focus:border-teal-primary/30 rounded-xl pl-10 pr-4 py-2.5 text-sm font-600 outline-none transition-all placeholder:text-slate-400"
              aria-label="Search test series"
            />
          </div>
        </div>

        {/* Tabs + Filters - Premium Pill Layout */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          {/* Tabs */}
          <div
            className="flex items-center gap-2 p-1.5 bg-cream rounded-2xl overflow-x-auto no-scrollbar shadow-inner"
            role="tablist"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl text-sm md:text-base font-800 transition-all whitespace-nowrap ${activeTab === tab.id
                  ? "bg-teal-primary text-white shadow-lg shadow-teal-primary/20"
                  : "text-navy-dark/60 hover:text-navy-dark hover:bg-cream-dark/50"
                  }`}
              >
                {tab.label}
                <span
                  className={`text-xs font-900 px-2 py-0.5 rounded-full ${activeTab === tab.id
                    ? "bg-white/20 text-white"
                    : "bg-navy-dark/10 text-navy-dark/50"
                    }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs font-900 text-slate-400 uppercase tracking-widest mr-2 hidden sm:block">Level</span>
            {difficultyFilters.map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`text-xs md:text-sm font-800 px-4 md:px-5 py-2.5 rounded-xl whitespace-nowrap transition-all border-2 ${difficulty === d
                  ? "bg-navy-dark border-navy-dark text-white shadow-xl shadow-navy-dark/10"
                  : "bg-white border-cream-dark text-slate-500 hover:border-slate-300 hover:text-navy-dark"
                  }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}