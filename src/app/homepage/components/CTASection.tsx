"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";

export default function CTASection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[2.5rem] bg-navy-dark p-8 md:p-14 overflow-hidden shadow-2xl"
        >
          {/* Decorative glows */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-primary/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-accent/5 rounded-full blur-[80px] -translate-x-1/2 translate-y-1/2" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-blue mb-6 inline-block bg-white/5 text-blue-bright border-white/10 px-4 py-1.5 uppercase tracking-widest text-[10px]">
                Limited Scholarship Seats Open
              </span>
              <h2 className="text-3xl md:text-5xl font-900 text-white leading-[1.1] mb-6 tracking-tighter">
                Your target team is <br />
                <span className="text-blue-bright italic">waiting to be cracked.</span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg mb-8 max-w-lg font-500 leading-relaxed">
                Join 2.4 Lakh+ aspirants preparing with India's most results-oriented ecosystem. Start your journey with a free mock test and personalized roadmap.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Link href="/test-series" className="btn-primary px-10 py-4 shadow-blue-glow w-full sm:w-auto justify-center">
                  Join Your Team Now
                </Link>
                <Link href="/" className="text-white font-800 text-sm flex items-center gap-2 hover:text-blue-bright transition-colors">
                  View Demo Dashboard <Icon name="ArrowRightIcon" size={16} />
                </Link>
              </div>
            </div>

            {/* In-section dashboard card mockup */}
            <div className="relative hidden lg:block">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="bg-white/5 backdrop-blur-3xl rounded-3xl p-8 border border-white/10 shadow-2xl"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-blue-primary/20 flex items-center justify-center text-blue-bright border border-white/5">
                    <Icon name="TrophyIcon" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-900 text-lg">2024 Results</h3>
                    <p className="text-slate-400 text-xs font-600">Top Recruiters & Exams</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { label: "UPSC CSE 2024", count: "124+", color: "bg-blue-primary" },
                    { label: "TNPSC Group 1-4", count: "482+", color: "bg-green-500" },
                    { label: "SSC & Banking", count: "310+", color: "bg-purple-500" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${item.color}`} />
                        <span className="text-xs font-700 text-slate-300">{item.label}</span>
                      </div>
                      <span className="text-sm font-900 text-white tracking-wide">{item.count}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-white/5">
                  <div className="flex justify-between items-center text-[10px] font-900 uppercase tracking-widest text-slate-500 mb-2">
                    <span>Performance Score</span>
                    <span className="text-blue-bright">94.2%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full w-[94.2%] bg-blue-primary rounded-full shadow-[0_0_10px_rgba(26,115,232,0.3)]" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Footnote tags as seen in image bottom */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          {["UPSC", "TNPSC", "SSC", "IBPS", "RRB"].map(tag => (
            <span key={tag} className="text-[10px] font-900 uppercase tracking-widest text-navy-dark">{tag} PREPARATION</span>
          ))}
        </div>
      </div>
    </section>
  );
}