"use client";

import React, { useState } from "react";
import TestSeriesHeader from "./TestSeriesHeader";
import TestSeriesGrid from "./TestSeriesGrid";

export default function TestSeriesInteractive() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="flex flex-col">
      <TestSeriesHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <TestSeriesGrid activeTab={activeTab} searchQuery={searchQuery} />
      </div>
    </div>
  );
}

export function TestSeriesIntroduction() {
  return (
    <div className="p-12 bg-navy-dark text-white rounded-[3rem] mb-12 shadow-premium overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-primary/10 rounded-full blur-[100px]" />
      <div className="relative z-10">
        <h3 className="text-3xl md:text-4xl font-900 mb-4 tracking-tight">Join the Elite Test Series</h3>
        <p className="text-slate-400 text-lg font-500 max-w-xl">
          Master the art of answer writing and prelims elimination with India's most advanced UPSC test ecosystem.
        </p>
      </div>
    </div>
  );
}