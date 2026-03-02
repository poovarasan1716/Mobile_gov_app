"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import { cn } from "@/lib/utils";

const features = [
  {
    id: "test-series",
    title: "Mock Tests for All Exams",
    description: "2,400+ high-quality MCQs covering UPSC, TNPSC, SSC, IBPS, RRB and 50+ exams. Real exam pattern, timed tests, instant scoring.",
    icon: "AcademicCapIcon",
    badge: "Free Tests Available",
    href: "/test-series",
    className: "bg-gradient-to-br from-white to-blue-pale border-blue-100",
  },
  {
    id: "study-material",
    title: "Syllabus-Mapped Notes",
    description: "Topic-wise notes for every government exam. NCERT summaries, PYQ analysis, current affairs — all organized by subject and exam.",
    icon: "BookOpenIcon",
    badge: "340+ PDF Guides",
    href: "/study-material",
    className: "bg-white border-slate-100",
  },
  {
    id: "current-affairs",
    title: "Daily Current Affairs",
    description: "Morning digest of The Hindu, PIB, and Indian Express. Mapped to specific exam syllabi. Available for UPSC, TNPSC, SSC and banking exams.",
    icon: "NewspaperIcon",
    badge: "Daily 7 AM",
    href: "/",
    className: "bg-amber-light/30 border-amber-200",
  },
  {
    id: "ai-assistant",
    title: "Smart Study Planner",
    description: "AI-powered study planner tailored to your target exam. Identifies weak areas, suggests daily targets, and tracks your readiness score.",
    icon: "SparklesIcon",
    badge: "Beta Access",
    href: "/",
    className: "bg-navy-dark text-white border-navy-light",
    dark: true,
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-cream/30" aria-labelledby="features-heading">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 md:mb-16">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="badge-blue mb-6 inline-block tracking-wider"
          >
            Preparation Toolkit
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            id="features-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-900 text-navy-dark mb-4 md:mb-6 tracking-tighter leading-[1.1]"
          >
            Everything you need <br />
            to <span className="gradient-text-blue italic">crack any exam.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base md:text-lg text-slate-500 font-600 leading-relaxed max-w-2xl"
          >
            No more jumping between 10 different websites. Get structured notes, mock tests, current affairs, and performance analytics — all in one place for every government exam.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "group relative p-6 md:p-8 rounded-2xl border shadow-sm transition-all duration-500 overflow-hidden",
                feature.className
              )}
            >
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-start justify-between mb-5 md:mb-6">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center shadow-inner",
                    feature.dark ? "bg-white/10" : "bg-blue-pale border border-blue-light"
                  )}>
                    <Icon name={feature.icon} size={22} className="text-blue-primary" />
                  </div>
                  <span className={cn(
                    "px-4 py-1.5 text-[10px] md:text-xs font-900 rounded-xl uppercase tracking-widest",
                    feature.dark ? "bg-white/10 text-blue-bright" : "bg-blue-primary/10 text-blue-primary"
                  )}>
                    {feature.badge}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg md:text-xl font-900 mb-2 md:mb-3 tracking-tight leading-tight">{feature.title}</h3>
                  <p className={cn(
                    "text-sm mb-4 font-500 leading-relaxed",
                    feature.dark ? "text-slate-400" : "text-slate-500"
                  )}>
                    {feature.description}
                  </p>
                </div>

                <Link
                  href={feature.href}
                  className={cn(
                    "inline-flex items-center gap-3 text-xs md:text-sm font-900 uppercase tracking-widest mt-auto",
                    feature.dark ? "text-blue-bright" : "text-navy-dark"
                  )}
                >
                  Explore Now <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              {/* Decorative glow blob */}
              <div className={cn(
                "absolute -bottom-20 -right-20 w-48 h-48 md:w-72 md:h-72 rounded-full blur-[100px] opacity-20 transition-all duration-700 group-hover:scale-125",
                feature.dark ? "bg-blue-primary/40" : "bg-blue-primary/30"
              )} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}