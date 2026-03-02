"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

/* ─── Data ─── */
const packages = [
  {
    id: "starter",
    name: "Starter",
    price: "₹999",
    period: "/3 months",
    highlight: false,
    badge: "",
    features: [
      "5 Mock Tests per exam",
      "Basic Study Material (PDF)",
      "Daily Current Affairs",
      "Email Support",
      "Community Forum Access",
    ],
    cta: "Get Started",
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹2,499",
    period: "/6 months",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Unlimited Mock Tests",
      "Complete Study Material Library",
      "Daily Current Affairs + Analysis",
      "Previous Year Papers with Solutions",
      "Performance Analytics Dashboard",
      "Priority Email & Chat Support",
      "Weekly Doubt Sessions",
    ],
    cta: "Start Pro Plan",
  },
  {
    id: "ultimate",
    name: "Ultimate",
    price: "₹4,999",
    period: "/12 months",
    highlight: false,
    badge: "Best Value",
    features: [
      "Everything in Pro",
      "1-on-1 Mentor Sessions (Monthly)",
      "Personalized Study Roadmap",
      "Interview Preparation Module",
      "Subject-wise Expert Videos",
      "Dedicated Exam Strategist",
      "Priority Phone Support",
      "Certificate of Completion",
    ],
    cta: "Go Ultimate",
  },
];

const courses = [
  {
    title: "UPSC CSE Complete Foundation",
    tag: "UPSC",
    rating: "4.8",
    students: "45,200+",
    modules: 42,
    hours: "320+",
    color: "from-blue-primary to-blue-deep",
    icon: "🏛️",
  },
  {
    title: "SSC CGL Crash Course 2025",
    tag: "SSC",
    rating: "4.7",
    students: "31,800+",
    modules: 28,
    hours: "180+",
    color: "from-teal-500 to-teal-700",
    icon: "⚡",
  },
  {
    title: "IBPS PO + Clerk Combined",
    tag: "Banking",
    rating: "4.9",
    students: "28,400+",
    modules: 35,
    hours: "240+",
    color: "from-amber-brand to-orange-600",
    icon: "🏦",
  },
  {
    title: "TNPSC Group 1-4 Master Pack",
    tag: "State PSC",
    rating: "4.6",
    students: "19,600+",
    modules: 38,
    hours: "280+",
    color: "from-purple-500 to-violet-700",
    icon: "📜",
  },
];

const stats = [
  { value: "2.4L+", label: "Enrolled Students" },
  { value: "50+", label: "Courses Available" },
  { value: "847+", label: "Selections in 2024" },
  { value: "4.8/5", label: "Average Rating" },
];

const howItWorks = [
  { step: "01", title: "Sign Up & Choose Plan", desc: "Create your account and pick the package that suits your exam goals.", icon: "UserPlusIcon" },
  { step: "02", title: "Access Your Courses", desc: "Get instant access to structured study material, tests, and video lessons.", icon: "BookOpenIcon" },
  { step: "03", title: "Practice & Analyze", desc: "Take mock tests, track your performance, and identify improvement areas.", icon: "ChartBarIcon" },
  { step: "04", title: "Crack Your Exam", desc: "Follow your personalized roadmap and clear your target exam with confidence.", icon: "TrophyIcon" },
];

const whyUs = [
  { icon: "SparklesIcon", title: "AI-Powered Analytics", desc: "Smart dashboards that identify your weak areas and auto-generate a personalized improvement roadmap.", gradient: "from-blue-primary to-blue-bright" },
  { icon: "ClockIcon", title: "Adaptive Mock Tests", desc: "Tests that adjust difficulty in real-time based on your performance — just like the actual exam.", gradient: "from-purple-500 to-violet-600" },
  { icon: "PlayCircleIcon", title: "Bite-Sized Video Lessons", desc: "120+ hours of expert lectures broken into 15-min micro-lessons for maximum retention.", gradient: "from-amber-brand to-orange-500" },
  { icon: "ChartBarIcon", title: "Live Rank Predictor", desc: "See where you stand nationally after every mock test with our real-time rank prediction engine.", gradient: "from-teal-500 to-cyan-600" },
  { icon: "ShieldCheckIcon", title: "Exam-Day Simulator", desc: "Timed, full-length simulations with real interface, negative marking, and pressure-training mode.", gradient: "from-coral to-rose-600" },
  { icon: "BookOpenIcon", title: "Offline Study Mode", desc: "Download PDFs, notes, and video lectures for uninterrupted study — no internet required.", gradient: "from-green-exam to-emerald-600" },
];

const liveActivity = [
  "Rahul from Delhi just scored 178/200 in UPSC Mock 🎯",
  "Sneha completed SSC CGL Full Course — 100% 🏆",
  "1,247 students are practicing right now 🔥",
  "New batch: RRB NTPC 2026 crash course launched 🚀",
  "Priya improved her rank from #4,200 to #342 📈",
  "50,000+ mock tests attempted this week 💪",
  "Karthik cleared TNPSC Group 1 — Rank 7 🎓",
  "New: IBPS PO 2026 study material uploaded 📚",
];

const examCategories = [
  { name: "UPSC CSE", icon: "🏛️", students: "45,200+", tests: 120, subjects: 8, difficulty: "Advanced", color: "bg-blue-primary" },
  { name: "SSC CGL", icon: "⚡", students: "31,800+", tests: 85, subjects: 5, difficulty: "Intermediate", color: "bg-purple-600" },
  { name: "IBPS PO", icon: "🏦", students: "28,400+", tests: 70, subjects: 5, difficulty: "Intermediate", color: "bg-amber-brand" },
  { name: "RRB NTPC", icon: "🚆", students: "22,100+", tests: 60, subjects: 4, difficulty: "Moderate", color: "bg-teal-600" },
  { name: "State PSC", icon: "📜", students: "19,600+", tests: 95, subjects: 7, difficulty: "Advanced", color: "bg-rose-500" },
  { name: "Defence", icon: "🎖️", students: "15,300+", tests: 45, subjects: 4, difficulty: "Moderate", color: "bg-green-exam" },
];

export default function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [activeExam, setActiveExam] = useState(0);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace("/homepage");
    }
  }, [isAuthenticated, isLoading, router]);


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-navy-dark flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) return null;

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      {/* ─── STICKY NAVBAR ─── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-xl shadow-md border-b border-blue-100" : "bg-white"}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-blue-primary flex items-center justify-center">
                <Icon name="AcademicCapIcon" size={20} className="text-white" />
              </div>
              <span className="text-xl font-900 tracking-tight text-navy-dark">GovExam<span className="text-blue-primary">Pro</span></span>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-700 text-navy-light">
              <a href="#courses" className="hover:text-blue-primary transition-colors">Courses</a>
              <a href="#pricing" className="hover:text-blue-primary transition-colors">Pricing</a>
              <a href="#how-it-works" className="hover:text-blue-primary transition-colors">How It Works</a>
              <a href="#why-us" className="hover:text-blue-primary transition-colors">Why Us</a>
              <a href="#exams" className="hover:text-blue-primary transition-colors">Exams</a>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login" className="hidden sm:inline-flex px-5 py-2 text-sm font-800 text-navy-light hover:text-blue-primary rounded-lg hover:bg-blue-light transition-all">
                Log In
              </Link>
              <Link href="/login?mode=signup" className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-blue-primary text-white text-sm font-800 rounded-lg hover:bg-blue-deep transition-all shadow-sm shadow-blue-glow">
                Sign Up Free
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ─── HERO ─── */}
      <section className="relative pt-32 pb-24 md:pt-44 md:pb-36 bg-[#0a0f1d] overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Subtle Grid */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />

          {/* Radial Glows */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.25, 0.15],
              x: [0, 50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-blue-primary/30 rounded-full blur-[160px] pointer-events-none"
          />
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1],
              x: [0, -40, 0],
              y: [0, 20, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-bright/20 rounded-full blur-[140px] pointer-events-none"
          />

          {/* Floating Particle Accents */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -20, 0],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5
              }}
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 20}%`
              }}
              className="absolute w-1 h-1 bg-blue-bright rounded-full blur-[1px]"
            />
          ))}
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-primary/10 border border-blue-primary/20 text-blue-bright text-[10px] font-black tracking-[0.2em] uppercase mb-8 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-blue-bright animate-pulse" />
                Trusted by 2.4 Lakh+ Students
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-[4.2rem] font-[1000] text-white leading-[0.95] tracking-tighter mb-8 italic uppercase">
                Master Any <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-bright via-white to-blue-bright bg-[length:200%_auto] animate-shimmer">Government Exam</span>
              </h1>

              <p className="text-slate-400 text-lg md:text-xl font-bold leading-relaxed max-w-xl mb-10 border-l-4 border-blue-primary/30 pl-6">
                Structured courses, unlimited mock tests, video lectures, and AI-powered analytics — everything you need to crack UPSC, SSC, Banking, Railways & State PSC exams.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-14">
                <Link href="/login?mode=signup" className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-blue-primary text-white rounded-2xl font-[1000] text-xs uppercase tracking-[0.2em] overflow-hidden transition-all shadow-2xl shadow-blue-primary/20">
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  <span className="relative flex items-center gap-2">
                    Explore Courses — It&apos;s Free
                    <Icon name="ArrowRightIcon" size={16} />
                  </span>
                </Link>
                <a href="#pricing" className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white/5 border border-white/10 text-white rounded-2xl font-[1000] text-xs uppercase tracking-[0.2em] hover:bg-white/10 transition-all backdrop-blur-sm">
                  View Pricing
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-8 border-t border-white/5 relative">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="text-3xl font-[1000] text-white tabular-nums tracking-tighter italic">
                      {s.value}
                    </div>
                    <div className="text-[10px] text-slate-500 font-black mt-2 uppercase tracking-widest leading-tight">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, ease: "circOut" }}
              viewport={{ once: true }}
              className="hidden lg:block relative"
            >
              {/* Decorative Frame */}
              <div className="absolute -inset-10 bg-blue-primary/5 rounded-[4rem] blur-3xl" />

              <div className="relative group/card">
                <div className="bg-white/[0.03] border border-white/10 rounded-[3rem] p-10 backdrop-blur-2xl shadow-4xl relative overflow-hidden group-hover/card:border-white/20 transition-all duration-700">
                  {/* Glowing Edge Gradient */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />

                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-blue-bright animate-pulse" />
                      <span className="text-[10px] font-black text-blue-bright uppercase tracking-[0.3em]">Popular Intelligence Nodes</span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3].map(v => <div key={v} className="w-1.5 h-1.5 rounded-full bg-white/10" />)}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {courses.slice(0, 3).map((c, i) => (
                      <motion.div
                        key={c.title}
                        initial={{ x: 20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ x: 10, backgroundColor: "rgba(255,255,255,0.06)" }}
                        className="flex items-center gap-6 p-5 rounded-[2rem] bg-white/[0.02] border border-white/5 transition-all cursor-crosshair group/item"
                      >
                        <div className="w-16 h-16 rounded-2xl bg-navy-dark border border-white/5 flex items-center justify-center text-3xl shadow-2xl group-hover/item:scale-110 transition-transform">
                          {c.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-black text-white truncate uppercase tracking-tight">{c.title}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{c.modules} Modules</span>
                            <span className="w-1 h-1 rounded-full bg-white/10" />
                            <span className="text-[9px] text-blue-bright font-black uppercase tracking-widest italic">⭐ {c.rating} Accuracy</span>
                          </div>
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-blue-primary/10 flex items-center justify-center text-blue-bright opacity-0 group-hover/item:opacity-100 transition-opacity">
                          <Icon name="ArrowRightIcon" size={14} />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Global Repository</p>
                      <p className="text-xs text-white font-[1000] uppercase italic tracking-tighter leading-none">50+ courses available</p>
                    </div>
                    <button className="px-5 py-2.5 bg-white/5 rounded-xl text-[10px] font-black text-blue-bright uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all">
                      View All Archive →
                    </button>
                  </div>
                </div>

                {/* Floating HUD Elements */}
                <motion.div
                  animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-8 -top-8 bg-white/95 backdrop-blur-md rounded-3xl shadow-3xl p-5 border border-blue-50/50 hidden md:block"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-primary/10 flex items-center justify-center text-2xl shadow-inner text-blue-primary italic">🏆</div>
                    <div>
                      <p className="text-sm font-[1000] text-navy-dark leading-none italic uppercase">847+ Selections</p>
                      <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">2024 Intelligence Report</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 12, 0], rotate: [0, -2, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -left-12 bottom-12 bg-navy-dark rounded-3xl shadow-4xl p-5 border border-white/10 hidden md:block"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-bright opacity-40" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-bright shadow-[0_0_10px_#38bdf8]" />
                    </div>
                    <div>
                      <p className="text-sm font-[1000] text-white leading-none tracking-tight">12,847+ ACTIVATED</p>
                      <p className="text-[9px] text-blue-bright/60 font-black uppercase tracking-widest mt-1 italic">Real-time Node Sync</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── COURSES SECTION ─── */}
      <section id="courses" className="py-24 md:py-36 bg-[#f8fafc] relative overflow-hidden">
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: "linear-gradient(#0047FF 1px, transparent 1px), linear-gradient(90deg, #0047FF 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-24"
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-primary/5 border border-blue-primary/10 text-blue-primary text-[10px] font-black tracking-[0.3em] uppercase mb-4 italic">
              <Icon name="AcademicCapIcon" size={14} /> Universal Academy Node
            </div>
            <h2 className="text-4xl md:text-5xl font-[1000] text-navy-dark tracking-tighter mb-4 uppercase italic">
              Expert-Curated <span className="text-blue-primary">Intelligence Packs</span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto font-bold uppercase tracking-wide">
              Comprehensive, strategic preparation modules engineered by toppers and subject-matter experts.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {courses.map((course, i) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white rounded-[2.5rem] border border-slate-200/60 p-8 shadow-xl hover:shadow-4xl transition-all duration-500 overflow-hidden cursor-pointer"
              >
                {/* Tactical Accent */}
                <div className={cn("absolute top-0 left-0 w-full h-2 bg-gradient-to-r transition-all duration-500 group-hover:h-3", course.color)} />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform group-hover:bg-navy-dark group-hover:text-white group-hover:rotate-3 duration-500">
                      {course.icon}
                    </div>
                    <span className="px-3 py-1 bg-blue-primary/5 text-blue-primary text-[9px] font-black rounded-lg uppercase tracking-widest border border-blue-primary/10">
                      {course.tag}
                    </span>
                  </div>

                  <h3 className="font-[1000] text-navy-dark text-lg mb-3 leading-tight uppercase italic group-hover:text-blue-primary transition-colors">
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-4 py-4 mb-6 border-y border-slate-50">
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">Modules</p>
                      <p className="text-sm font-black text-navy-dark tabular-nums leading-none">{course.modules}</p>
                    </div>
                    <div className="w-px h-6 bg-slate-100" />
                    <div className="space-y-1">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">Content</p>
                      <p className="text-sm font-black text-navy-dark tabular-nums leading-none">{course.hours} HRS</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(v => (
                          <div key={v} className={cn("w-1 h-3 rounded-full", v <= 4 ? "bg-blue-primary" : "bg-slate-200")} />
                        ))}
                      </div>
                      <span className="text-[10px] font-black text-navy-dark italic">{course.rating}</span>
                    </div>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className="w-10 h-10 rounded-xl bg-navy-dark text-white flex items-center justify-center shadow-lg group-hover:bg-blue-primary transition-colors"
                    >
                      <Icon name="ArrowRightIcon" size={16} />
                    </motion.div>
                  </div>
                </div>

                {/* Decorative Background ID */}
                <div className="absolute -bottom-4 -right-2 text-[6rem] font-[1000] text-slate-50 pointer-events-none group-hover:text-blue-primary/5 transition-colors uppercase italic leading-none">
                  {course.tag.charAt(0)}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-20">
            <Link
              href="/login?mode=signup"
              className="group inline-flex items-center gap-4 px-10 py-5 bg-navy-dark text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] overflow-hidden transition-all shadow-2xl hover:bg-black"
            >
              <span className="relative z-10 flex items-center gap-3">
                View All Intelligence Archive
                <Icon name="ArrowRightIcon" size={14} className="text-blue-bright transition-transform group-hover:translate-x-2" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── OPERATIONAL PROTOCOL (HOW IT WORKS) ─── */}
      <section id="how-it-works" className="py-24 md:py-36 bg-white relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-primary/10 text-blue-primary text-[10px] font-black tracking-[0.3em] uppercase mb-4 border border-blue-primary/10 italic">
              System Initialization
            </div>
            <h2 className="text-4xl md:text-5xl font-[1000] text-navy-dark tracking-tighter mb-4 uppercase italic">
              Operational <span className="text-blue-primary">Protocol</span>
            </h2>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">Establish Command Link in 4 Sequential Nodes</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 max-w-6xl mx-auto relative">
            {/* Connecting Vector Path (Visible on Desktop) */}
            <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-blue-primary/20 to-transparent z-0">
              <motion.div
                animate={{ left: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 -translate-y-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-blue-bright to-transparent blur-[1px]"
              />
            </div>

            {howItWorks.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center group relative z-10"
              >
                <div className="relative mb-8">
                  <div className="w-28 h-28 rounded-[2.5rem] bg-navy-dark mx-auto flex items-center justify-center shadow-2xl group-hover:bg-blue-primary transition-all duration-500 group-hover:rotate-6 border border-white/10 group-hover:border-blue-bright/30">
                    <Icon name={item.icon} size={40} className="text-blue-bright" />
                  </div>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-primary text-white text-[11px] font-[1000] px-3 py-1 rounded-full border-2 border-white shadow-lg uppercase italic">
                    ID-{item.step}
                  </div>
                </div>

                <h3 className="font-[1000] text-navy-dark text-lg mt-1 mb-3 uppercase italic group-hover:text-blue-primary transition-colors">{item.title}</h3>
                <p className="text-slate-500 text-xs font-bold leading-relaxed max-w-[200px] mx-auto uppercase tracking-wide opacity-70">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TACTICAL ADVANTAGE (WHY US) ─── */}
      <section id="why-us" className="py-12 md:py-16 bg-[#f1f5f9] relative overflow-hidden">
        {/* Clean Professional Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#0047FF 0.5px, transparent 0.5px)", backgroundSize: "24px 24px" }} />
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-blue-primary/5 text-blue-primary text-[9px] font-black tracking-[0.3em] uppercase mb-5 border border-blue-primary/10 italic">
              <Icon name="BoltIcon" size={12} /> Excellence Framework
            </div>
            <h2 className="text-4xl md:text-5xl font-[1000] text-navy-dark tracking-tighter mb-4 uppercase italic">
              Tactical <span className="text-blue-primary">Advantage</span>
            </h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] max-w-xl mx-auto opacity-70">
              Engineered for absolute mastery. Powered by intelligent neural synthesis.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-white rounded-2xl border border-slate-200/50 p-8 hover:border-blue-primary/30 hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden"
              >
                {/* Subtle Accent Glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-[0.03] blur-3xl transition-opacity duration-700`} />

                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:bg-navy-dark group-hover:text-white transition-all duration-500`}>
                    <Icon name={item.icon} size={24} className="group-hover:text-blue-bright transition-colors" />
                  </div>

                  <h3 className="font-[1000] text-navy-dark text-lg mb-3 tracking-tight uppercase italic group-hover:text-blue-primary transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-500 text-xs font-bold leading-relaxed uppercase tracking-wide opacity-70 group-hover:opacity-100 transition-opacity">
                    {item.desc}
                  </p>

                  <div className="mt-6 w-full h-px bg-slate-100 relative overflow-hidden">
                    <motion.div
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.8 }}
                      className="absolute inset-0 bg-blue-primary/20"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── LIVE ACTIVITY TICKER ─── */}
      <section className="py-6 bg-navy-dark overflow-hidden border-y border-white/5 relative">
        <div className="absolute inset-0 bg-blue-primary/5 blur-xl pointer-events-none" />
        <div className="relative">
          <div className="flex animate-ticker whitespace-nowrap">
            {[...liveActivity, ...liveActivity, ...liveActivity].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-4 px-12 text-[10px] font-black text-white uppercase tracking-[0.2em] italic">
                <span className="w-2 h-2 rounded-full bg-blue-bright animate-pulse shadow-[0_0_8px_#38bdf8]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
      {/* ─── PRICING (STRATEGIC TIERS) ─── */}
      <section id="pricing" className="py-24 md:py-36 bg-[#f8fafc] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-primary/10 text-blue-primary text-[10px] font-black tracking-[0.3em] uppercase mb-4 border border-blue-primary/10 italic">
              Resource Allocation
            </div>
            <h2 className="text-4xl md:text-5xl font-[1000] text-navy-dark tracking-tighter mb-4 uppercase italic">
              Strategic <span className="text-blue-primary">Tiers</span>
            </h2>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">Select Your Training Intensity</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "relative rounded-[3rem] p-10 transition-all duration-500 overflow-hidden group/pkg",
                  pkg.highlight
                    ? "bg-navy-dark text-white shadow-4xl scale-[1.05] z-10 border border-blue-primary/30"
                    : "bg-white border border-slate-200/60 hover:border-blue-primary/40 shadow-xl"
                )}
              >
                {pkg.highlight && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-primary/20 blur-[60px] -translate-y-1/2 translate-x-1/2" />
                )}

                {pkg.badge && (
                  <div className={cn(
                    "absolute top-6 right-8 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest italic shadow-lg",
                    pkg.highlight ? "bg-blue-primary text-white" : "bg-amber-100 text-amber-600 border border-amber-200"
                  )}>
                    {pkg.badge}
                  </div>
                )}

                <div className="mb-10">
                  <h3 className={cn("text-xl font-[1000] uppercase italic tracking-tighter mb-4", pkg.highlight ? "text-white" : "text-navy-dark")}>
                    {pkg.name} Node
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className={cn("text-5xl font-[1000] tabular-nums tracking-tighter italic", pkg.highlight ? "text-blue-bright" : "text-navy-dark")}>
                      {pkg.price}
                    </span>
                    <span className={cn("text-[10px] font-black uppercase tracking-widest opacity-50", pkg.highlight ? "text-white" : "text-slate-500")}>
                      {pkg.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-10 border-t border-white/5 pt-8">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <div className={cn("w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 shadow-inner", pkg.highlight ? "bg-white/10 text-blue-bright" : "bg-blue-primary/10 text-blue-primary")}>
                        <Icon name="CheckIcon" size={12} className="stroke-[3]" />
                      </div>
                      <span className={cn("text-[11px] font-bold uppercase tracking-wide italic", pkg.highlight ? "text-slate-300" : "text-slate-600")}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/login?mode=signup"
                  className={cn(
                    "w-full flex items-center justify-center gap-3 py-5 rounded-2xl text-[10px] font-[1000] uppercase tracking-[0.3em] transition-all shadow-2xl",
                    pkg.highlight
                      ? "bg-blue-primary text-white hover:bg-white hover:text-navy-dark shadow-blue-primary/20"
                      : "bg-navy-dark text-white hover:bg-blue-primary shadow-navy-dark/10"
                  )}
                >
                  {pkg.cta}
                  <Icon name="ArrowRightIcon" size={14} className="group-hover/pkg:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EXAM EXPLORER (NODE SYNC) ─── */}
      <section id="exams" className="py-24 md:py-36 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-primary/[0.02] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-primary/5 border border-blue-primary/10 text-blue-primary text-[10px] font-black tracking-[0.3em] uppercase mb-4 italic">
              <Icon name="MagnifyingGlassIcon" size={12} /> Strategic Alignment
            </div>
            <h2 className="text-4xl md:text-5xl font-[1000] text-navy-dark tracking-tighter mb-4 uppercase italic">
              Target <span className="text-blue-primary">Selectors</span>
            </h2>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">Identify Mission Objectives by Grid Sector</p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 max-w-6xl mx-auto">
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
              {examCategories.map((cat, i) => (
                <motion.button
                  key={cat.name}
                  onClick={() => setActiveExam(i)}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 text-left relative overflow-hidden",
                    activeExam === i
                      ? "bg-navy-dark border-navy-dark text-white shadow-2xl scale-[1.02]"
                      : "bg-slate-50 border-slate-100 hover:border-blue-primary/30 text-navy-dark/70"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center text-3xl shadow-lg transition-transform",
                    activeExam === i ? "bg-blue-primary text-white rotate-3" : "bg-white text-navy-dark"
                  )}>
                    {cat.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-[1000] uppercase italic tracking-tighter truncate leading-none mb-1.5">{cat.name}</p>
                    <p className={cn("text-[8px] font-black uppercase tracking-widest leading-none", activeExam === i ? "text-blue-bright" : "text-slate-400")}>
                      {cat.students} Active Nodes
                    </p>
                  </div>
                  {activeExam === i && (
                    <motion.div layoutId="exam-dot" className="absolute right-4 w-1.5 h-1.5 rounded-full bg-blue-bright shadow-[0_0_8px_#38bdf8]" />
                  )}
                </motion.button>
              ))}
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeExam}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-slate-50 border border-slate-100 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden h-full group/panel"
                >
                  <div className={cn("absolute top-0 right-0 w-64 h-64 opacity-5 blur-[100px] -translate-y-1/2 translate-x-1/2 rounded-full transition-colors duration-1000", examCategories[activeExam].color.replace('bg-', 'bg-'))} />

                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-12">
                    <div className="space-y-3">
                      <span className="px-3 py-1 bg-white/50 border border-slate-200 text-blue-primary text-[8px] font-black rounded-lg uppercase tracking-[0.3em] italic">Sector Locked: {examCategories[activeExam].name}</span>
                      <h3 className="text-4xl font-[1000] text-navy-dark tracking-tighter italic uppercase leading-tight">{examCategories[activeExam].name} Mission</h3>
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(v => <div key={v} className="w-1 h-4 bg-blue-primary rounded-full odd:h-6" />)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12">
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Success Rate</p>
                      <p className="text-xl font-[1000] text-blue-primary italic">84.2%</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Intel Nodes</p>
                      <p className="text-xl font-[1000] text-navy-dark italic">{examCategories[activeExam].tests}+</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Complexity</p>
                      <p className="text-xl font-[1000] text-amber-500 italic uppercase tracking-tighter">{examCategories[activeExam].difficulty}</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Neural Links</p>
                      <p className="text-xl font-[1000] text-emerald-500 italic">{examCategories[activeExam].subjects}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-10 border-t border-slate-200/60">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide max-w-xs">{examCategories[activeExam].name} preparation grid is fully synchronized with latest 2026 patterns.</p>
                    <Link href="/login?mode=signup" className="px-10 py-5 bg-navy-dark text-white rounded-[1.5rem] font-[1000] text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-blue-primary transition-all group/btn">
                      Initiate Node <Icon name="PaperAirplaneIcon" size={14} className="inline-block ml-2 text-blue-bright group-hover/btn:translate-x-2 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FINAL NEURAL HELIX CTA ─── */}
      <section className="py-44 md:py-64 bg-white relative overflow-hidden">
        {/* Neural Helix System */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[800px] opacity-[0.08]" viewBox="0 0 1400 800">
            {/* Curvy Helix Paths */}
            <motion.path
              d="M -100 400 C 200 100, 500 700, 700 400 C 900 100, 1200 700, 1500 400"
              fill="none"
              stroke="url(#helixGradient)"
              strokeWidth="1.5"
              strokeDasharray="10 20"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 5, ease: "easeInOut" }}
            />
            <motion.path
              d="M -100 400 C 200 700, 500 100, 700 400 C 900 700, 1200 100, 1500 400"
              fill="none"
              stroke="url(#helixGradient2)"
              strokeWidth="1.5"
              strokeDasharray="5 15"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 5, ease: "easeInOut", delay: 1 }}
            />

            <defs>
              <linearGradient id="helixGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1a73e8" stopOpacity="0" />
                <stop offset="50%" stopColor="#1a73e8" stopOpacity="1" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="helixGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                <stop offset="50%" stopColor="#38bdf8" stopOpacity="1" />
                <stop offset="100%" stopColor="#1a73e8" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0">
            {[
              { label: "AI Oracle", icon: "BoltIcon", start: 0, color: "blue", path: "helix1" },
              { label: "Live Intel", icon: "SignalIcon", start: 0.25, color: "sky", path: "helix2" },
              { label: "Rank Meta", icon: "ChartBarIcon", start: 0.5, color: "indigo", path: "helix1" },
              { label: "Expert Hub", icon: "AcademicCapIcon", start: 0.75, color: "blue", path: "helix2" },
            ].map((node, i) => (
              <motion.div
                key={i}
                animate={{
                  x: ["10vw", "90vw", "10vw"],
                  y: [
                    i % 2 === 0 ? "25vh" : "75vh",
                    i % 2 === 0 ? "75vh" : "25vh",
                    i % 2 === 0 ? "25vh" : "75vh"
                  ],
                  scale: [1, 1.05, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 22 + i * 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 2,
                  times: [0, 0.5, 1]
                }}
                className="absolute top-0 left-0"
              >
                <div className="relative -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: [-1, 1, -1] }}
                    className="flex items-center gap-4 px-6 py-4 bg-white/90 border border-slate-100 rounded-2xl shadow-premium backdrop-blur-2xl group cursor-pointer"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-primary to-blue-bright rounded-2xl opacity-0 group-hover:opacity-10 blur-sm transition-opacity" />

                    <div className="w-10 h-10 rounded-xl bg-navy-dark flex items-center justify-center text-blue-bright shadow-2xl relative overflow-hidden">
                      <Icon name={node.icon} size={18} />
                      <motion.div
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      />
                    </div>
                    <div>
                      <p className="text-[9px] font-[1000] text-blue-primary uppercase tracking-[0.3em] mb-0.5">{node.label}</p>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <p className="text-[10px] font-black text-navy-dark uppercase italic opacity-70">Synchronized</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="mb-20">
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="inline-flex px-6 py-2 rounded-full bg-blue-primary/5 border border-blue-primary/10 text-blue-primary text-[10px] font-black tracking-[0.4em] uppercase mb-12 italic"
              >
                Neural Synchronization Active
              </motion.div>

              <h2 className="text-5xl md:text-8xl font-[1000] text-navy-dark tracking-tighter italic uppercase leading-[0.75] mb-12 select-none group">
                Establish <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-br from-navy-dark via-blue-primary to-blue-bright animate-shimmer bg-[length:200%_auto] relative">
                  Command
                  <motion.div
                    animate={{ width: ["0%", "100%", "0%"] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -bottom-4 left-0 h-2 bg-blue-primary/20 rounded-full"
                  />
                </span>
              </h2>

              <p className="text-slate-500 text-xl md:text-2xl font-bold uppercase tracking-[0.3em] opacity-40 max-w-3xl mx-auto leading-relaxed mb-20 px-4">
                Deploy your potential onto India&apos;s most sophisticated <br className="hidden md:block" /> government examination intelligence matrix.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link
                  href="/login?mode=signup"
                  className="group relative px-12 py-6 bg-navy-dark text-white rounded-3xl font-[1000] text-[11px] uppercase tracking-[0.5em] overflow-hidden transition-all shadow-2xl hover:bg-black hover:-translate-y-2"
                >
                  <span className="relative z-10 flex items-center gap-6">
                    Initiate Deployment
                    <Icon name="ChevronDoubleRightIcon" size={16} className="text-blue-bright transition-transform group-hover:translate-x-3 animate-pulse" />
                  </span>
                  <motion.div
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-primary/10 to-transparent pointer-events-none"
                  />
                </Link>

                <Link
                  href="/login"
                  className="px-12 py-6 bg-white border-2 border-slate-100 text-navy-dark rounded-3xl font-[1000] text-[11px] uppercase tracking-[0.5em] hover:bg-slate-50 hover:border-blue-primary/20 transition-all hover:-translate-y-1 group"
                >
                  <span className="flex items-center gap-4">
                    Access Portal <Icon name="LockOpenIcon" size={14} className="text-slate-400 group-hover:text-blue-primary" />
                  </span>
                </Link>
              </div>
            </div>

            <div className="flex justify-center items-end gap-16 h-20 pt-10">
              {[1, 2, 3, 4, 5, 6, 7].map(v => (
                <div key={v} className="w-1.5 bg-slate-50 rounded-full relative overflow-hidden h-full group">
                  <motion.div
                    animate={{ height: ["10%", "90%", "30%", "70%", "15%"] }}
                    transition={{ duration: 3 + Math.random(), repeat: Infinity, delay: v * 0.1 }}
                    className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-blue-primary to-blue-bright group-hover:from-emerald-400 group-hover:to-emerald-600 transition-colors"
                  />
                  <div className="absolute top-0 left-0 w-full h-1 bg-white opacity-20" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER (COMMAND CENTER) ─── */}
      <footer className="bg-black py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">
            <div className="col-span-2 lg:col-span-2 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-primary flex items-center justify-center shadow-2xl">
                  <Icon name="AcademicCapIcon" size={24} className="text-white" />
                </div>
                <span className="text-2xl font-[1000] text-white uppercase italic tracking-tighter">Kalam <span className="text-blue-primary">Pro</span></span>
              </div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest leading-relaxed max-w-sm">
                India&apos;s premier neural synthesis engine for government examination mastery. High-fidelity training for absolute results.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em] italic text-blue-primary/80">Sectors</h4>
              <ul className="space-y-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">UPSC CSE</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">SSC CGL / CHSL</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">IBPS / BANKING</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">STATE PSC</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em] italic text-blue-primary/80">Support</h4>
              <ul className="space-y-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">Command Center</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">Help Archive</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">Mission Briefings</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">Signal Support</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.4em] italic text-blue-primary/80">Protocols</h4>
              <ul className="space-y-4 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">Terms of Service</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">Privacy Shield</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">Security Node</li>
                <li className="hover:text-blue-bright cursor-crosshair transition-colors">Intel Rights</li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.3em]">© 2026 Kalam Pro Intelligence Systems. All Units Active.</p>
            <div className="flex items-center gap-8 opacity-40">
              <div className="flex gap-1">
                {[1, 2, 3].map(v => <div key={v} className="w-1.5 h-1.5 rounded-full bg-blue-primary" />)}
              </div>
              <span className="text-[9px] font-black text-blue-primary uppercase tracking-widest">Neural Sync Stable</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
