"use client";

import React, { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/AppIcon";

const statsData = [
  {
    value: 340,
    suffix: "+",
    label: "Study PDFs",
    icon: "DocumentTextIcon",
    color: "text-teal-primary",
    bg: "bg-teal-pale",
  },
  {
    value: 28,
    suffix: "L+",
    label: "Total Downloads",
    icon: "ArrowDownTrayIcon",
    color: "text-amber-700",
    bg: "bg-amber-light",
  },
  {
    value: 8,
    suffix: "",
    label: "Subjects Covered",
    icon: "BookOpenIcon",
    color: "text-green-700",
    bg: "bg-green-50",
  },
  {
    value: 52,
    suffix: "",
    label: "Updates in 2026",
    icon: "ArrowPathIcon",
    color: "text-blue-700",
    bg: "bg-blue-50",
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const steps = 40;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + increment, target);
            setCount(Math.floor(current));
            if (current >= target) clearInterval(timer);
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-mono font-700 text-3xl lg:text-4xl">
      {count}{suffix}
    </span>
  );
}

export default function DownloadStatsStrip() {
  return (
    <section
      className="py-14 lg:py-18 bg-navy-dark relative overflow-hidden"
      aria-label="Platform statistics"
    >
      <div
        className="absolute inset-0 dot-pattern opacity-20"
        aria-hidden="true"
      />
      <div className="relative w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl lg:text-3xl text-white mb-2">
            India's Largest UPSC Study Library
          </h2>
          <p className="text-slate-400 text-sm" style={{ fontWeight: 500 }}>
            Curated by ex-IAS officers, subject experts, and UPSC toppers
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {statsData.map((s) => (
            <div
              key={s.label}
              className="glass-dark rounded-3xl p-6 text-center"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${s.bg} flex items-center justify-center mx-auto mb-4`}
              >
                <Icon name={s.icon as any} size={20} className={s.color} />
              </div>
              <div className={s.color}>
                <AnimatedCounter target={s.value} suffix={s.suffix} />
              </div>
              <p className="text-slate-400 text-xs mt-2" style={{ fontWeight: 600 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}