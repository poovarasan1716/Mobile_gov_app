"use client";

import React, { useMemo } from "react";
import TestCard, { TestData } from "./TestCard";

const allTests: TestData[] = [
  {
    id: "prelims-gs-full-1",
    title: "Prelims Mock #01 — GS Full Test",
    subtitle: "Focus: Constitutional Framework & Medieval India structure. Includes 2025 Current Affairs updates.",
    category: "prelims",
    difficulty: "Intermediate",
    questions: 100,
    duration: 120,
    attempts: 18420,
    avgScore: 112,
    maxScore: 200,
    isFree: true,
    isNew: false,
    subjects: ["History", "Polity", "Geography", "Economics", "Science"],
    userAttempted: true,
    userScore: 124,
    userRank: 1247,
  },
  {
    id: "prelims-gs-full-2",
    title: "Prelims Mock #02 — GS Full Test",
    subtitle: "Focus: Ecology, Climate Change & Macro-economic indicators. Advanced elimination practice.",
    category: "prelims",
    difficulty: "Advanced",
    questions: 100,
    duration: 120,
    attempts: 14830,
    avgScore: 98,
    maxScore: 200,
    isNew: true,
    subjects: ["Environment", "Economy", "Current Affairs", "Science & Tech"],
    scheduledAt: "2026-02-21T10:00:00+05:30",
  },
  {
    id: "prelims-polity-sectional",
    title: "Prelims Mock #03 — Polity Sectional",
    subtitle: "Focus: Fundamental Rights, DPSP & Judicial Review. Deep dive into Constitutional Law.",
    category: "prelims",
    difficulty: "Foundation",
    questions: 50,
    duration: 60,
    attempts: 24100,
    avgScore: 34,
    maxScore: 50,
    isFree: true,
    subjects: ["Indian Polity", "Constitutional Law"],
    userAttempted: false,
  },
  {
    id: "prelims-csat",
    title: "Prelims Mock #04 — CSAT Paper II",
    subtitle: "Focus: Logical Reasoning & Reading Comprehension. Accuracy building for Qualifying paper.",
    category: "prelims",
    difficulty: "Intermediate",
    questions: 80,
    duration: 120,
    attempts: 12500,
    avgScore: 110,
    maxScore: 200,
    subjects: ["Comprehension", "Logical Reasoning", "Quantitative Aptitude"],
  },
  {
    id: "mains-gs1-full",
    title: "Mains Mock #01 — GS Paper I",
    subtitle: "Focus: Post-Independence History & Society. Evaluate structural answer writing skills.",
    category: "mains",
    difficulty: "Advanced",
    questions: 20,
    duration: 180,
    attempts: 8900,
    avgScore: 145,
    maxScore: 250,
    isNew: true,
    subjects: ["Indian Heritage", "Modern History", "World Geography", "Society"],
  },
  {
    id: "mains-gs2-full",
    title: "Mains Mock #02 — GS Paper II",
    subtitle: "Focus: Statutory Bodies & Global Relations. Analytical approach to Governance topics.",
    category: "mains",
    difficulty: "Advanced",
    questions: 20,
    duration: 180,
    attempts: 7200,
    avgScore: 138,
    maxScore: 250,
    subjects: ["Governance", "Polity", "Social Justice", "International Relations"],
  },
  {
    id: "mains-essay",
    title: "Mains Mock #03 — Essay Writing",
    subtitle: "Focus: Philosophical themes & Ethics in Public Life. Mastery over flow and coherence.",
    category: "mains",
    difficulty: "Advanced",
    questions: 2,
    duration: 180,
    attempts: 5600,
    avgScore: 110,
    maxScore: 250,
    subjects: ["Essay Writing", "Critical Thinking"],
  },
  {
    id: "optional-sociology",
    title: "Optional Mock #01 — Sociology I",
    subtitle: "Focus: Structural Functionalism & Conflict Theory. Specialized academic writing practice.",
    category: "optional",
    difficulty: "Intermediate",
    questions: 8,
    duration: 180,
    attempts: 3400,
    avgScore: 145,
    maxScore: 250,
    subjects: ["Sociology", "Social Theory"],
  },
  {
    id: "optional-history",
    title: "Optional Mock #02 — History I",
    subtitle: "Focus: Indus Valley to Mahajanapadas. Map-based analysis and archaeology evidence.",
    category: "optional",
    difficulty: "Advanced",
    questions: 8,
    duration: 180,
    attempts: 4100,
    avgScore: 140,
    maxScore: 250,
    subjects: ["Ancient India", "Medieval India", "Historiography"],
  },
];

interface TestSeriesGridProps {
  activeTab: string;
  searchQuery: string;
}

export default function TestSeriesGrid({ activeTab, searchQuery }: TestSeriesGridProps) {
  const filtered = useMemo(() => {
    return allTests.filter((t) => {
      const matchTab = activeTab === "all" || t.category === activeTab;
      const matchSearch =
        !searchQuery ||
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.subjects.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchTab && matchSearch;
    });
  }, [activeTab, searchQuery]);

  if (filtered.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="w-16 h-16 rounded-3xl bg-cream-dark flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🔍</span>
        </div>
        <p className="font-700 text-navy-dark text-lg mb-2">No tests found</p>
        <p className="text-slate-500 text-sm">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div
      className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
      role="list"
      aria-label={`${activeTab} test series`}
    >
      {filtered.map((test) => (
        <div key={test.id} role="listitem">
          <TestCard test={test} />
        </div>
      ))}
    </div>
  );
}