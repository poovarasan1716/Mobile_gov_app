"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] bg-hero-gradient flex items-center pt-24 pb-16 overflow-hidden">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Blue glow blobs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-blue-primary/20 rounded-full blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute -bottom-20 left-0 w-[400px] h-[400px] bg-blue-bright/15 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="w-full px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* LEFT — Headline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-primary/20 border border-blue-primary/30 text-blue-bright text-xs font-800 tracking-widest uppercase mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-bright animate-pulse" />
                India's #1 Govt Exam Preparation Portal
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-900 text-white leading-[1.08] tracking-tighter mb-6">
                Clear Any{" "}
                <span className="text-blue-bright">Government Exam</span>
                <br />
                with Confidence.
              </h1>

              <p className="text-slate-400 text-base md:text-lg font-500 leading-relaxed max-w-lg mb-8">
                Structured notes, step-by-step guidance, and unlimited mock tests for
                UPSC, TNPSC, SSC, IBPS, RRB and all state &amp; central exams. Enrich your
                preparation and achieve your dreams.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                {["UPSC CSE", "TNPSC", "SSC CGL", "IBPS PO", "RRB NTPC"].map((exam, i) => (
                  <span
                    key={exam}
                    className="px-3 py-1.5 bg-white/8 border border-white/15 rounded-lg text-xs font-800 text-slate-300"
                  >
                    {exam}
                  </span>
                ))}
                <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-700 text-slate-500">
                  +45 more
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/test-series"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-primary text-white rounded-xl font-900 text-sm tracking-wide hover:bg-blue-deep transition-all duration-300 shadow-blue-glow"
                >
                  Start Free Test
                  <Icon name="ArrowRightIcon" size={16} />
                </Link>
                <Link
                  href="#prepare"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/8 border border-white/15 text-white rounded-xl font-800 text-sm tracking-wide hover:bg-white/15 transition-all duration-300"
                >
                  Browse All Exams
                </Link>
              </div>

              {/* Social proof */}
              <div className="mt-10 pt-10 border-t border-white/10 flex flex-wrap gap-8">
                {[
                  { value: "2.4L+", label: "Active Students" },
                  { value: "50+", label: "Exams Covered" },
                  { value: "847+", label: "Selections 2024" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-900 text-white">{stat.value}</p>
                    <p className="text-xs text-slate-400 font-600 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-[580px]">
              {/* Main browser mockup */}
              <div className="relative bg-white/8 border border-white/15 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
                {/* Browser chrome bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                    <div className="w-3 h-3 rounded-full bg-green-400/70" />
                  </div>
                  <div className="flex-1 mx-4 px-4 py-1 bg-white/5 rounded-lg">
                    <span className="text-[11px] text-slate-500 font-600">govexam.in/dashboard</span>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-6 space-y-4">
                  {/* Top row: Exam Progress */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Mock Tests", value: "24", icon: "📝", color: "bg-blue-primary/20" },
                      { label: "Accuracy", value: "82%", icon: "🎯", color: "bg-green-500/20" },
                      { label: "Study Days", value: "67", icon: "🔥", color: "bg-orange-400/20" },
                    ].map((card) => (
                      <div key={card.label} className={`${card.color} rounded-xl p-4 border border-white/10`}>
                        <span className="text-xl">{card.icon}</span>
                        <p className="text-xl font-900 text-white mt-1">{card.value}</p>
                        <p className="text-[10px] text-slate-400 font-700 mt-0.5">{card.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Progress bars */}
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                    <p className="text-xs font-900 text-white mb-3">Syllabus Coverage</p>
                    {[
                      { label: "UPSC GS Foundation", val: 78, color: "bg-blue-primary" },
                      { label: "TNPSC Tamil Nadu History", val: 65, color: "bg-green-500" },
                      { label: "SSC Quantitative Aptitude", val: 91, color: "bg-purple-500" },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="text-slate-400 font-700">{item.label}</span>
                          <span className="text-white font-900">{item.val}%</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.val}%` }}
                            transition={{ duration: 1.5, delay: 1 }}
                            className={`h-full ${item.color} rounded-full`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recent activity */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                      <p className="text-[10px] text-slate-400 font-700 mb-2">Today's Test</p>
                      <p className="text-sm font-900 text-white">TNPSC Group 2</p>
                      <p className="text-[10px] text-blue-bright mt-1">Score: 87/100</p>
                      <div className="mt-3 flex gap-1">
                        {[1, 2, 3, 4, 5].map(i => (
                          <div key={i} className={`h-6 w-3 rounded-sm ${i <= 4 ? 'bg-blue-primary' : 'bg-white/10'}`} />
                        ))}
                      </div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                      <p className="text-[10px] text-slate-400 font-700 mb-2">Leaderboard</p>
                      {[
                        { name: "Karthik R.", score: "94%" },
                        { name: "Priya S.", score: "91%" },
                        { name: "You", score: "87%", highlight: true },
                      ].map((s) => (
                        <div key={s.name} className={`flex justify-between text-[10px] py-0.5 ${s.highlight ? "text-blue-bright font-900" : "text-slate-400 font-700"}`}>
                          <span>{s.name}</span>
                          <span>{s.score}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating exam card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -right-6 top-16 bg-white rounded-2xl shadow-2xl p-4 w-44 border border-slate-100"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-pale flex items-center justify-center">
                    <span className="text-sm">🏆</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-900 text-navy-dark">UPSC Mocks</p>
                    <p className="text-[9px] text-slate-400 font-600">2,400+ Tests</p>
                  </div>
                </div>
                <div className="h-1 bg-slate-100 rounded-full">
                  <div className="h-full w-3/4 bg-blue-primary rounded-full" />
                </div>
                <p className="text-[9px] text-slate-400 mt-1">74% complete</p>
              </motion.div>

              {/* Floating live badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -left-8 bottom-24 bg-white rounded-2xl shadow-2xl p-3 border border-slate-100"
              >
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                  </div>
                  <span className="text-[10px] font-900 text-navy-dark">12,847 studying now</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}