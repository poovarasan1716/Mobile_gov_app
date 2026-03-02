"use client";

import React, { useMemo } from "react";
import MaterialCard, { MaterialData } from "./MaterialCard";

const allMaterials: MaterialData[] = [
  {
    id: "polity-laxmikanth-notes",
    title: "M. Laxmikanth — Indian Polity Complete Notes",
    description: "Chapter-wise notes covering all constitutional provisions, amendments, and landmark SC judgements.",
    subject: "polity",
    type: "Notes",
    pages: 284,
    downloadCount: 48200,
    bookmarkCount: 12400,
    difficulty: "Intermediate",
    tags: ["Constitution", "Parliament", "Judiciary", "Federalism"],
    author: "UPSCPrep Editorial",
    updatedAt: "Jan 2026",
    isFeatured: true,
    fileSize: "18.4 MB",
    previewPages: 12,
  },
  {
    id: "polity-pyq-2015-2024",
    title: "Polity PYQs 2015–2024 — Solved & Explained",
    description: "All previous year questions on Polity with answer keys, detailed explanations, and frequency analysis.",
    subject: "polity",
    type: "PYQ Papers",
    pages: 96,
    downloadCount: 36700,
    bookmarkCount: 9800,
    difficulty: "Advanced",
    tags: ["PYQ", "Constitutional Law", "Amendment", "Rights"],
    author: "Rajiv Ahuja, Ex-IAS",
    updatedAt: "Feb 2026",
    isNew: true,
    fileSize: "6.2 MB",
    previewPages: 8,
  },
  {
    id: "history-spectrum-notes",
    title: "Spectrum Modern History — Concise Notes",
    description: "Condensed notes from Spectrum covering 1857 to Independence. Timeline charts included.",
    subject: "history",
    type: "Notes",
    pages: 142,
    downloadCount: 41800,
    bookmarkCount: 11200,
    difficulty: "Foundation",
    tags: ["Modern India", "Freedom Struggle", "1857", "Congress"],
    author: "UPSCPrep Editorial",
    updatedAt: "Dec 2025",
    fileSize: "9.8 MB",
    previewPages: 10,
  },
  {
    id: "history-ancient-medieval",
    title: "Ancient & Medieval India — NCERT Summary",
    description: "Comprehensive summary of NCERT Class 6–12 History with maps, dynasties, and culture notes.",
    subject: "history",
    type: "NCERT Summary",
    pages: 118,
    downloadCount: 29400,
    bookmarkCount: 7600,
    difficulty: "Foundation",
    tags: ["Ancient India", "Maurya", "Mughal", "Bhakti Movement"],
    author: "Sunita Krishnamurthy",
    updatedAt: "Nov 2025",
    fileSize: "7.4 MB",
    previewPages: 8,
  },
  {
    id: "geography-certificate-notes",
    title: "Physical Geography — Certificate Book Notes",
    description: "Detailed notes on geomorphology, climatology, oceanography, and biogeography for UPSC.",
    subject: "geography",
    type: "Notes",
    pages: 198,
    downloadCount: 33500,
    bookmarkCount: 8900,
    difficulty: "Intermediate",
    tags: ["Physical Geography", "Climate", "Monsoon", "Rocks"],
    author: "UPSCPrep Editorial",
    updatedAt: "Jan 2026",
    isFeatured: true,
    fileSize: "14.6 MB",
    previewPages: 12,
  },
  {
    id: "economics-ramesh-singh",
    title: "Indian Economy — Ramesh Singh Key Concepts",
    description: "Topic-wise summary of Indian Economy covering planning, banking, trade, and poverty.",
    subject: "economics",
    type: "Notes",
    pages: 176,
    downloadCount: 38100,
    bookmarkCount: 10200,
    difficulty: "Intermediate",
    tags: ["GDP", "Banking", "Poverty", "Budget", "Trade Policy"],
    author: "Meera Pillai, IES",
    updatedAt: "Feb 2026",
    isNew: true,
    fileSize: "11.2 MB",
    previewPages: 10,
  },
  {
    id: "science-tech-notes",
    title: "Science & Technology — Current Developments 2025",
    description: "Space tech, biotech, defence, AI/ML, and emerging technologies mapped to UPSC syllabus.",
    subject: "science",
    type: "Notes",
    pages: 88,
    downloadCount: 27600,
    bookmarkCount: 7100,
    difficulty: "Intermediate",
    tags: ["ISRO", "AI", "Biotech", "Defence", "Space"],
    author: "UPSCPrep Editorial",
    updatedAt: "Feb 2026",
    isNew: true,
    fileSize: "5.8 MB",
    previewPages: 6,
  },
  {
    id: "environment-shankar-ias",
    title: "Environment & Ecology — Shankar IAS Summary",
    description: "Complete notes on biodiversity, climate change, pollution, and international conventions.",
    subject: "environment",
    type: "Notes",
    pages: 132,
    downloadCount: 31900,
    bookmarkCount: 8400,
    difficulty: "Foundation",
    tags: ["Biodiversity", "Climate Change", "UNFCCC", "Wildlife"],
    author: "UPSCPrep Editorial",
    updatedAt: "Jan 2026",
    fileSize: "8.6 MB",
    previewPages: 8,
  },
  {
    id: "current-affairs-jan-2026",
    title: "Current Affairs Digest — January 2026",
    description: "Monthly compilation of UPSC-relevant news with analysis, static linkages, and MCQs.",
    subject: "current-affairs",
    type: "Notes",
    pages: 64,
    downloadCount: 22800,
    bookmarkCount: 6200,
    difficulty: "Intermediate",
    tags: ["January 2026", "Polity", "Economy", "International"],
    author: "UPSCPrep News Desk",
    updatedAt: "01 Feb 2026",
    isNew: true,
    fileSize: "4.2 MB",
    previewPages: 5,
  },
  {
    id: "topper-notes-ias-2024",
    title: "IAS 2024 Topper Notes — Priya Sharma (AIR 34)",
    description: "Handwritten-style digital notes on GS I & II shared by AIR 34 with personal mnemonics.",
    subject: "polity",
    type: "Topper Notes",
    pages: 74,
    downloadCount: 19400,
    bookmarkCount: 8800,
    difficulty: "Advanced",
    tags: ["Topper Strategy", "GS I", "GS II", "Mnemonics"],
    author: "Priya Sharma, IAS AIR 34",
    updatedAt: "Dec 2025",
    isFeatured: true,
    fileSize: "12.1 MB",
    previewPages: 5,
  },
  {
    id: "government-economic-survey",
    title: "Economic Survey 2025–26 — Key Highlights",
    description: "Annotated highlights from the official Economic Survey with UPSC-relevance markers.",
    subject: "economics",
    type: "Government Reports",
    pages: 48,
    downloadCount: 16700,
    bookmarkCount: 5900,
    difficulty: "Advanced",
    tags: ["Economic Survey", "GDP", "Fiscal Policy", "Budget"],
    author: "Ministry of Finance (Annotated)",
    updatedAt: "Feb 2026",
    isNew: true,
    fileSize: "3.4 MB",
    previewPages: 4,
  },
  {
    id: "geography-india-atlas",
    title: "India — Physical & Political Maps Workbook",
    description: "Practice maps for all rivers, mountain ranges, national parks, and states. Fill-in format.",
    subject: "geography",
    type: "Notes",
    pages: 56,
    downloadCount: 24300,
    bookmarkCount: 6700,
    difficulty: "Foundation",
    tags: ["Maps", "Rivers", "National Parks", "Districts"],
    author: "Aditya Bose, Geography Faculty",
    updatedAt: "Nov 2025",
    fileSize: "22.8 MB",
    previewPages: 6,
  },
];

interface MaterialsGridProps {
  searchQuery: string;
  activeSubject: string;
  activeType: string;
}

export default function MaterialsGrid({
  searchQuery,
  activeSubject,
  activeType,
}: MaterialsGridProps) {
  const filtered = useMemo(() => {
    return allMaterials.filter((m) => {
      const matchSubject = activeSubject === "all" || m.subject === activeSubject;
      const matchType = activeType === "All Types" || m.type === activeType;
      const matchSearch =
        !searchQuery ||
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        m.author.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSubject && matchType && matchSearch;
    });
  }, [searchQuery, activeSubject, activeType]);

  if (filtered.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="w-16 h-16 rounded-3xl bg-cream-dark flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">📭</span>
        </div>
        <p className="font-700 text-navy-dark text-lg mb-2">No materials found</p>
        <p className="text-slate-500 text-sm">Try a different subject or search term</p>
      </div>
    );
  }

  const featured = filtered.filter((m) => m.isFeatured);
  const recent = filtered.filter((m) => m.isNew && !m.isFeatured);
  const rest = filtered.filter((m) => !m.isFeatured && !m.isNew);

  return (
    <div className="space-y-10">
      {/* Featured Section */}
      {featured.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-lg">⭐</span>
            <h2 className="font-700 text-navy-dark text-lg" style={{ fontWeight: 700 }}>
              Featured Materials
            </h2>
            <span className="badge-teal">{featured.length}</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((m) => (
              <MaterialCard key={m.id} material={m} />
            ))}
          </div>
        </div>
      )}

      {/* New Additions */}
      {recent.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-lg">🆕</span>
            <h2 className="font-700 text-navy-dark text-lg" style={{ fontWeight: 700 }}>
              Recently Added
            </h2>
            <span className="badge-green">{recent.length} new</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recent.map((m) => (
              <MaterialCard key={m.id} material={m} />
            ))}
          </div>
        </div>
      )}

      {/* All Others */}
      {rest.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-lg">📂</span>
            <h2 className="font-700 text-navy-dark text-lg" style={{ fontWeight: 700 }}>
              All Materials
            </h2>
            <span className="badge-navy">{rest.length}</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((m) => (
              <MaterialCard key={m.id} material={m} />
            ))}
          </div>
        </div>
      )}

      {/* Total count */}
      <p className="text-center text-xs text-slate-400 py-4" style={{ fontWeight: 600 }}>
        Showing {filtered.length} of {allMaterials.length} materials
      </p>
    </div>
  );
}