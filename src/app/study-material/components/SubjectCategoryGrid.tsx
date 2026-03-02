"use client";

import React, { useRef, useEffect } from "react";
import Icon from "@/components/ui/AppIcon";
import { cn } from "@/lib/utils";

interface SubjectCategoryGridProps {
  onSubjectSelect: (subject: string) => void;
}

const categories = [
  {
    id: "polity",
    label: "Indian Polity",
    emoji: "⚖️",
    count: 48,
    description: "Constitution, Parliament, Judiciary & Federal Structure.",
    color: "from-teal-pale to-white border-teal-200",
    accent: "text-teal-primary",
    icon: "ScaleIcon",
  },
  {
    id: "history",
    label: "History",
    emoji: "🏛️",
    count: 52,
    description: "Ancient, Medieval & Modern Indian History records.",
    color: "from-amber-light to-white border-amber-200",
    accent: "text-amber-700",
    icon: "BuildingLibraryIcon",
  },
  {
    id: "geography",
    label: "Geography",
    emoji: "🌍",
    count: 44,
    description: "Physical, Human & Indian Geography atlas & notes.",
    color: "from-green-50 to-white border-green-200",
    accent: "text-green-700",
    icon: "GlobeAltIcon",
  },
  {
    id: "economics",
    label: "Economics",
    emoji: "📈",
    count: 56,
    description: "Macro-economics, Budget, Trade & Development.",
    color: "from-blue-50 to-white border-blue-200",
    accent: "text-blue-700",
    icon: "ChartBarIcon",
  },
  {
    id: "science",
    label: "Science & Tech",
    emoji: "🔬",
    count: 38,
    description: "Space, Biotech, IT & Emerging Technologies.",
    color: "from-purple-50 to-white border-purple-200",
    accent: "text-purple-700",
    icon: "BeakerIcon",
  },
  {
    id: "environment",
    label: "Environment",
    emoji: "🌿",
    count: 42,
    description: "Ecology, Climate Change & Biodiversity Conservation.",
    color: "from-emerald-50 to-white border-emerald-200",
    accent: "text-emerald-700",
    icon: "SunIcon",
  },
  {
    id: "current-affairs",
    label: "Current Affairs",
    emoji: "🗞️",
    count: 60,
    description: "Monthly digests, daily summaries & news analysis.",
    color: "from-red-50 to-white border-red-200",
    accent: "text-red-700",
    icon: "NewspaperIcon",
  },
];

export default function SubjectCategoryGrid({ onSubjectSelect }: SubjectCategoryGridProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal-card").forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = "1";
                (el as HTMLElement).style.transform = "translateY(0)";
              }, i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32"
      aria-labelledby="subjects-heading"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="badge-teal mb-4 inline-block">Knowledge Repository</span>
            <h2
              id="subjects-heading"
              className="text-4xl md:text-5xl lg:text-6xl font-900 text-navy-dark tracking-tight leading-tight"
            >
              Master <span className="gradient-text-teal italic">every subject</span> <br />
              with precision.
            </h2>
          </div>
          <div className="text-left md:text-right">
            <p className="text-3xl font-900 text-navy-dark">340+</p>
            <p className="text-xs font-800 text-slate-400 uppercase tracking-widest">Premium PDF Guides</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => onSubjectSelect(cat.id)}
              className="reveal-card opacity-0 translate-y-8 flex flex-col items-start p-8 rounded-[2.5rem] bg-white border border-cream-dark transition-all duration-500 hover:shadow-premium hover:-translate-y-2 group text-left relative overflow-hidden"
              style={{ transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500", cat.color)} />

              <div className="relative z-10 w-16 h-16 rounded-2xl bg-cream flex items-center justify-center text-3xl mb-8 shadow-inner group-hover:scale-110 transition-transform">
                {cat.emoji}
              </div>

              <div className="relative z-10 flex-1">
                <h3 className="text-2xl font-800 text-navy-dark mb-4 leading-tight group-hover:text-teal-primary transition-colors">
                  {cat.label}
                </h3>
                <p className="text-sm font-500 text-slate-500 leading-relaxed mb-8">
                  {cat.description}
                </p>
              </div>

              <div className="relative z-10 w-full pt-6 border-t border-cream-dark flex items-center justify-between">
                <span className="text-xs font-900 text-slate-400 uppercase tracking-widest">{cat.count} Resources</span>
                <div className={cn("flex items-center gap-1 text-xs font-900 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity", cat.accent)}>
                  Explore <Icon name="ArrowRightIcon" size={14} />
                </div>
              </div>
            </button>
          ))}

          {/* All Materials Full-Width Card */}
          <button
            onClick={() => onSubjectSelect("all")}
            className="reveal-card opacity-0 translate-y-8 flex flex-col items-start p-8 rounded-[2.5rem] bg-navy-dark border border-navy-light shadow-2xl transition-all duration-500 hover:-translate-y-2 group text-left sm:col-span-2 lg:col-span-1 xl:col-span-1 relative overflow-hidden"
            style={{ transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

            <div className="relative z-10 w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-3xl mb-8">
              📚
            </div>

            <div className="relative z-10 flex-1">
              <h3 className="text-2xl font-800 text-white mb-4 leading-tight">
                Full Library
              </h3>
              <p className="text-sm font-500 text-slate-400 leading-relaxed mb-8">
                Access the complete decentralized knowledge pool of UPSC Prep.
              </p>
            </div>

            <div className="relative z-10 w-full pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-900 text-teal-primary uppercase tracking-widest">340+ Files</span>
              <Icon name="ArrowRightIcon" size={18} className="text-teal-primary group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}