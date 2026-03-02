"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import { cn } from "@/lib/utils";

const question = {
  id: "q1",
  number: 1,
  text: "With reference to the 'Pradhan Mantri Jan Dhan Yojana' (PMJDY), consider the following statements:\n1. It provides a universal access to banking facilities with at least one basic banking account for every unbanked adult.\n2. There is no requirement of maintaining any minimum balance in PMJDY accounts.\n3. The scheme offers an accidental insurance cover of ₹2 lakh and a life cover of ₹30,000 to eligible account holders.",
  options: [
    { id: "a", text: "1 and 2 only" },
    { id: "b", text: "2 and 3 only" },
    { id: "c", text: "1 and 3 only" },
    { id: "d", text: "1, 2 and 3" },
  ],
  correct: "d",
  explanation:
    "All statements are correct. PMJDY is a National Mission on Financial Inclusion. It provides (1) Universal access to banking facilities, (2) Basic savings bank accounts with no minimum balance, and (3) Financial literacy and insurance. The accidental insurance cover was increased from ₹1 lakh to ₹2 lakh for accounts opened after 28.08.2018.",
  subject: "Economics & Social Development",
  difficulty: "Standard UPSC",
  pyqYear: "Conceptual Reference",
};

export default function SampleQuestion() {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (optId: string) => {
    if (revealed) return;
    setSelected(optId);
  };

  const handleReveal = () => {
    if (selected) setRevealed(true);
  };

  const handleReset = () => {
    setSelected(null);
    setRevealed(false);
  };

  return (
    <section
      className="py-6 md:py-8"
      aria-labelledby="sample-question-heading"
    >
      <div className="max-w-4xl mx-auto px-0">
        <div className="mb-6">
          <span className="badge-teal mb-4 inline-block tracking-widest uppercase">Direct Demo</span>
          <h2
            id="sample-question-heading"
            className="text-2xl md:text-3xl font-900 text-navy-dark tracking-tighter leading-tight"
          >
            Experience the <span className="gradient-text-teal italic">Test Interface.</span>
          </h2>
          <p className="text-slate-500 text-base md:text-lg mt-4 font-500">
            Our platform replicates the exact scientific rigour and layout of the UPSC Civil Services Prelims.
            Attempt the assessment below to see the interactive logic in action.
          </p>
        </div>

        <div className="bg-white border border-cream-dark rounded-2xl p-5 md:p-7 shadow-premium relative overflow-hidden">
          {/* Subtle watermark background */}
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Icon name="AcademicCapIcon" size={120} className="text-navy-dark" />
          </div>

          {/* Question Meta Row */}
          <div className="flex flex-wrap items-center gap-2 mb-5 relative z-10">
            <span className="px-4 py-1.5 bg-navy-dark text-white rounded-xl text-[10px] font-900 uppercase tracking-widest shadow-lg shadow-navy-dark/10">Question 01</span>
            <span className="px-4 py-1.5 bg-teal-pale text-teal-primary border border-teal-primary/10 rounded-xl text-[10px] font-900 uppercase tracking-widest">{question.subject}</span>
            <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-xl text-[10px] font-900 uppercase tracking-widest">{question.difficulty}</span>
          </div>

          {/* Question Body */}
          <div className="mb-6 relative z-10">
            {question.text.split("\n").map((line, i) => (
              <p
                key={i}
                className={cn(
                  "text-navy-dark leading-relaxed",
                  i === 0 ? "text-base md:text-lg font-800 mb-4" : "text-sm text-slate-600 mb-2 pl-4 border-l-2 border-teal-primary/20 bg-cream/20 py-1 rounded-r-md"
                )}
              >
                {line}
              </p>
            ))}
          </div>

          {/* Interaction Zone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6 relative z-10" role="radiogroup" aria-label="Answer options">
            {question.options.map((opt) => {
              const isSelected = selected === opt.id;
              const isCorrect = opt.id === question.correct;

              let optClass = "border-2 border-cream-dark bg-white text-navy-dark hover:border-teal-primary/40 hover:shadow-lg transition-all";

              if (revealed) {
                if (isCorrect) optClass = "border-2 border-teal-primary bg-teal-pale/40 text-teal-primary shadow-inner";
                else if (isSelected && !isCorrect) optClass = "border-2 border-red-200 bg-red-50 text-red-600 shadow-inner";
                else optClass = "border-2 border-slate-100 bg-slate-50/50 text-slate-400 opacity-40 grayscale pointer-events-none";
              } else if (isSelected) {
                optClass = "border-2 border-navy-dark bg-navy-dark text-white shadow-2xl scale-[1.02]";
              }

              return (
                <button
                  key={opt.id}
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(opt.id)}
                  disabled={revealed}
                  className={cn(
                    "group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-700 text-left transition-all duration-500",
                    optClass
                  )}
                >
                  <span
                    className={cn(
                      "shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-900 border-2 transition-all duration-500",
                      revealed && isCorrect ? "border-teal-primary bg-teal-primary text-white" :
                        revealed && isSelected && !isCorrect ? "border-red-600 bg-red-600 text-white" :
                          isSelected ? "border-white bg-white text-navy-dark" : "border-navy-dark/10 text-navy-dark/30 group-hover:border-teal-primary/40"
                    )}
                  >
                    {revealed && isCorrect ? <Icon name="CheckIcon" size={16} /> :
                      revealed && isSelected && !isCorrect ? <Icon name="XMarkIcon" size={16} /> :
                        opt.id.toUpperCase()}
                  </span>
                  {opt.text}
                </button>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10 pt-5 border-t border-cream-dark/50">
            {!revealed ? (
              <button
                onClick={handleReveal}
                disabled={!selected}
                className={cn(
                  "btn-primary px-8 py-3 text-sm font-900 uppercase tracking-widest shadow-xl group",
                  !selected ? "opacity-30 cursor-not-allowed saturate-0" : "hover:scale-105"
                )}
              >
                Validate Logic
                <Icon name="ArrowRightIcon" size={20} className="group-hover:translate-x-2 transition-transform" />
              </button>
            ) : (
              <button onClick={handleReset} className="btn-secondary px-7 py-3 text-sm font-800 flex items-center gap-2 border-2 border-navy-dark bg-white hover:bg-navy-dark hover:text-white transition-all">
                <Icon name="ArrowPathIcon" size={20} />
                Try Next Case
              </button>
            )}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-teal-primary animate-pulse" />
              <p className="text-xs font-900 text-slate-400 uppercase tracking-[0.2em]">
                {!revealed ? "Evaluation engine active" : "Detailed breakdown below"}
              </p>
            </div>
          </div>

          {/* Detailed Explanation */}
          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-12 p-10 bg-navy-dark rounded-[2.5rem] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-primary/10 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-teal-primary/20 flex items-center justify-center text-teal-primary">
                    <Icon name="LightBulbIcon" size={24} />
                  </div>
                  <div>
                    <h3 className="text-teal-primary font-900 text-xs uppercase tracking-[0.3em]">
                      UPSC Assessment Log
                    </h3>
                    <p className="text-white font-700 text-lg">Solution Analysis</p>
                  </div>
                </div>

                <p className="text-lg text-slate-300 leading-relaxed font-600 block mb-6">
                  {question.explanation}
                </p>

                <div className="space-y-3 pt-6 border-t border-white/10">
                  <p className="text-[10px] font-900 text-slate-500 uppercase tracking-widest">Syllabus Mapping</p>
                  <div className="flex flex-wrap gap-3">
                    {["GS Paper III", "Economic Growth", "Inclusive Growth"].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-800 text-teal-primary uppercase">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}