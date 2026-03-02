"use client";

import React, { useState } from "react";
import StudyMaterialHeader from "./StudyMaterialHeader";
import SubjectCategoryGrid from "./SubjectCategoryGrid";
import MaterialsGrid from "./MaterialsGrid";
import DownloadStatsStrip from "./DownloadStatsStrip";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function StudyMaterialInteractive() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeSubject, setActiveSubject] = useState("all");
    const [activeType, setActiveType] = useState("All Types");
    const [showGrid, setShowGrid] = useState(false);

    const handleSubjectSelect = (subject: string) => {
        setActiveSubject(subject);
        setShowGrid(true);
        setTimeout(() => {
            document.getElementById("materials-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
    };

    const handleSearchChange = (q: string) => {
        setSearchQuery(q);
        if (q.length > 0) setShowGrid(true);
    };

    return (
        <div className="bg-cream/30 min-h-screen">
            <Header />

            <main className="pt-24 md:pt-32">
                <StudyMaterialHeader
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                    activeSubject={activeSubject}
                    onSubjectChange={(s) => { setActiveSubject(s); setShowGrid(true); }}
                    activeType={activeType}
                    onTypeChange={setActiveType}
                />

                {/* Categories Section */}
                {!showGrid && (
                    <div className="w-full opacity-100 transition-all duration-700">
                        <SubjectCategoryGrid onSubjectSelect={handleSubjectSelect} />
                    </div>
                )}

                {/* Results Grid Section */}
                <div
                    id="materials-grid"
                    className="w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
                >
                    {(showGrid || searchQuery || activeSubject !== "all" || activeType !== "All Types") && (
                        <div className="space-y-12">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    {(activeSubject !== "all" || activeType !== "All Types" || searchQuery) && (
                                        <button
                                            onClick={() => {
                                                setActiveSubject("all");
                                                setActiveType("All Types");
                                                setSearchQuery("");
                                                setShowGrid(false);
                                            }}
                                            className="group flex items-center gap-2 text-xs font-900 text-slate-400 hover:text-navy-dark transition-all uppercase tracking-widest"
                                        >
                                            <span className="group-hover:-translate-x-1 transition-transform">←</span>
                                            Back to Library
                                        </button>
                                    )}
                                    <h2 className="text-xl font-900 text-navy-dark hidden sm:block">
                                        Filtered Resources
                                    </h2>
                                </div>
                            </div>

                            <div className="min-h-[400px]">
                                <MaterialsGrid
                                    searchQuery={searchQuery}
                                    activeSubject={activeSubject}
                                    activeType={activeType}
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Supplemental Strip */}
                <DownloadStatsStrip />
            </main>

            <Footer />
        </div>
    );
}
