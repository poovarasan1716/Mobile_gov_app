"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence, useInView, useMotionValue, useTransform, useSpring, LayoutGroup, useScroll } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import Link from "next/link";
import PremiumHeader from "@/components/PremiumHeader";

/* ─── Animation Variants ─── */
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const popUp = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 200, damping: 20 } },
};

/* ─── Animated Counter ─── */
function useCounter(target: number, dur = 1200) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let s = 0;
    const inc = target / (dur / 16);
    const t = setInterval(() => { s += inc; if (s >= target) { setCount(target); clearInterval(t); } else setCount(Math.floor(s)); }, 16);
    return () => clearInterval(t);
  }, [inView, target, dur]);
  return { count, ref };
}

/* ─── Circular Progress Ring ─── */
function CircularProgress({ progress, size = 70, color = "#1a73e8", glow = false }: { progress: number; size?: number; color?: string; glow?: boolean }) {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e8f0fe" strokeWidth={6} />
        {glow && (
          <motion.circle
            cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={8}
            className="blur-[4px] opacity-30"
            initial={{ strokeDasharray: circ, strokeDashoffset: circ }}
            animate={{ strokeDashoffset: circ - (circ * progress) / 100 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
        )}
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={6}
          strokeLinecap="round"
          initial={{ strokeDasharray: circ, strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - (circ * progress) / 100 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-900 text-navy-dark">{progress}%</span>
      </div>
    </div>
  );
}

/* ─── Premium Course Card ─── */
function CourseCard({ course, idx }: { course: any; idx: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouse(e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 + idx * 0.15, type: "spring" }}
      onMouseMove={handleMouse}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); x.set(0); y.set(0); }}
      style={{ rotateX: springX, rotateY: springY, perspective: 1000 }}
      className="group relative bg-white rounded-[2.5rem] p-8 border border-blue-100 shadow-sm hover:shadow-2xl hover:border-blue-primary/30 transition-shadow duration-500 overflow-hidden cursor-pointer"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700`} />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-6">
          <div className="flex gap-4 items-center">
            <div className="relative">
              <CircularProgress progress={course.progress} size={80} color={course.ring} glow={isHovered} />
              <div className="absolute inset-0 flex items-center justify-center text-3xl">{course.icon}</div>
            </div>
            <div>
              <motion.span animate={isHovered ? { y: -2, scale: 1.05 } : { y: 0, scale: 1 }} className={`inline-block px-3 py-1 bg-gradient-to-r ${course.gradient} text-white text-[10px] font-900 rounded-full uppercase tracking-tighter mb-2 shadow-lg shadow-blue-primary/10`}>{course.tag}</motion.span>
              <h3 className="font-[1000] text-navy-dark text-xl leading-tight group-hover:text-blue-primary transition-colors">{course.title}</h3>
            </div>
          </div>
          <motion.div animate={isHovered ? { rotate: 45, scale: 1.2 } : { rotate: 0, scale: 1 }} className="w-10 h-10 rounded-full bg-blue-light flex items-center justify-center text-blue-primary"><Icon name="ArrowRightIcon" size={18} /></motion.div>
        </div>
        <div className="space-y-4">
          <div className="bg-blue-pale/40 rounded-2xl p-4 border border-blue-50">
            <div className="flex items-center justify-between mb-2"><span className="text-[10px] font-900 text-slate-400 uppercase">Current Milestone</span><span className="text-[10px] font-900 text-blue-primary">34% Complete</span></div>
            <p className="text-sm font-800 text-navy-dark flex items-center gap-2"><span className="text-lg">📖</span> {course.nextLesson}</p>
          </div>
        </div>
        <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className={`mt-6 w-full flex items-center justify-center gap-3 py-4 bg-gradient-to-r ${course.gradient} text-white rounded-[1.25rem] text-sm font-[1000] shadow-xl shadow-blue-primary/20 group-hover:shadow-blue-primary/40 relative overflow-hidden`}>
          <Icon name="PlayCircleIcon" size={20} />Continue Learning</motion.button>
      </div>
    </motion.div>
  );
}

/* ─── Nav Resource Card ─── */
function ResourceQuickCard({ title, desc, icon, color, delay }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring" }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white rounded-[2rem] p-6 border border-blue-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${color} opacity-[0.03] rounded-full translate-x-8 -translate-y-8 group-hover:scale-150 transition-transform duration-700`} />
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white mb-4 shadow-lg shadow-blue-primary/10 group-hover:rotate-6 transition-transform`}>
        <Icon name={icon} size={28} />
      </div>
      <h3 className="text-lg font-[1000] text-navy-dark mb-1 group-hover:text-blue-primary transition-colors">{title}</h3>
      <p className="text-xs font-bold text-slate-400 leading-relaxed">{desc}</p>
      <div className="mt-4 flex items-center gap-2 text-blue-primary text-[10px] font-[1000] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        Explore Now <Icon name="ArrowRightIcon" size={12} />
      </div>
    </motion.div>
  );
}

/* ─── Streak Heatmap Component ─── */
function StreakHeatmap() {
  const days = Array.from({ length: 35 }, (_, i) => ({ id: i, active: Math.random() > 0.4, intensity: Math.floor(Math.random() * 4) }));
  const colors = ["bg-blue-50", "bg-blue-200", "bg-blue-400", "bg-blue-primary", "bg-blue-deep"];
  return (
    <div className="bg-white rounded-[2rem] border border-blue-100 p-6 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-xl bg-blue-light flex items-center justify-center"><Icon name="CalendarIcon" size={16} className="text-blue-primary" /></div><h3 className="font-[1000] text-navy-dark text-lg">Study Consistency</h3></div>
        <span className="text-[10px] font-900 text-slate-400 uppercase tracking-widest">Last 5 Weeks</span>
      </div>
      <div className="flex gap-[4px] items-center">
        {Array.from({ length: 5 }).map((_, weekIdx) => (
          <div key={weekIdx} className="grid grid-rows-7 gap-[4px]">
            {days.slice(weekIdx * 7, (weekIdx + 1) * 7).map((day) => (
              <motion.div key={day.id} whileHover={{ scale: 1.5, zIndex: 10, borderRadius: "4px" }} className={`w-4 h-4 rounded-[3px] cursor-pointer transition-colors ${day.active ? colors[day.intensity + 1] : "bg-slate-100"}`} />
            ))}
          </div>
        ))}
        <div className="flex-1 ml-6 grid grid-cols-2 gap-4">
          <div className="p-4 bg-blue-pale/50 rounded-2xl border border-blue-50/50"><p className="text-[10px] font-[1000] text-slate-400 uppercase mb-1">Total Hours</p><p className="text-2xl font-[1000] text-blue-primary">186.4</p></div>
          <div className="p-4 bg-green-50 rounded-2xl border border-green-100/50"><p className="text-[10px] font-[1000] text-green-700 uppercase mb-1">Day Streak</p><p className="text-2xl font-[1000] text-green-exam">12</p></div>
        </div>
      </div>
    </div>
  );
}

/* ─── Floating Icon ─── */
function FloatingIcon({ icon, size = 40, top, left, delay = 0, duration = 4 }: any) {
  return (
    <motion.div initial={{ y: 0 }} animate={{ y: [0, -20, 0], rotate: [0, 8, -8, 0] }} transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }} className="absolute z-0 pointer-events-none opacity-[0.15]" style={{ top, left }}>
      <Icon name={icon} size={size} className="text-white" />
    </motion.div>
  );
}

/* ─── Banner Stat Component ─── */
function BannerStat({ val, suf, lbl, emoji }: { val: number; suf: string; lbl: string; emoji: string }) {
  const { count, ref } = useCounter(val);
  return (
    <motion.div ref={ref} variants={popUp} className="bg-white/[0.08] border border-white/10 rounded-2xl px-5 py-4 text-center min-w-[90px] backdrop-blur-md">
      <p className="text-xl font-[1000] text-white tabular-nums">{lbl === "Rank" ? "#" : ""}{count}{suf}</p>
      <p className="text-[10px] text-slate-400 font-[900] mt-1 uppercase tracking-tight">{emoji} {lbl}</p>
    </motion.div>
  );
}

/* ─── Data ─── */
const enrolledCourses = [
  { id: 1, title: "UPSC CSE Complete Foundation", tag: "UPSC", progress: 34, modules: 42, completedModules: 14, nextLesson: "Indian Polity — Fundamental Rights", gradient: "from-blue-500 via-blue-primary to-indigo-600", icon: "🏛️", ring: "#1a73e8" },
  { id: 2, title: "SSC CGL Crash Course 2025", tag: "SSC", progress: 12, modules: 28, completedModules: 3, nextLesson: "Quantitative Aptitude — Percentages", gradient: "from-teal-400 via-teal-500 to-emerald-600", icon: "⚡", ring: "#14b8a6" },
];

const recentTests = [
  { name: "UPSC Prelims Mock 04", score: 138, total: 200, pct: 69, rank: 342, date: "22 Feb", badge: "Good", color: "from-amber-400 to-amber-500" },
  { name: "SSC CGL Tier 1 — Set 02", score: 167, total: 200, pct: 84, rank: 128, date: "20 Feb", badge: "Excellent", color: "from-green-400 to-emerald-500" },
];

const weeklyGoals = [
  { label: "Study Time", current: 18, target: 25, unit: "hrs", gradient: "from-blue-primary to-blue-bright", emoji: "📚" },
  { label: "Mock Tests", current: 3, target: 5, unit: "tests", gradient: "from-purple-500 to-violet-500", emoji: "📊" },
  { label: "Daily Tasks", current: 8, target: 12, unit: "lessons", gradient: "from-amber-brand to-orange-400", emoji: "✅" },
];

const tips = [
  "💡 Focus on NCERT books for UPSC — they form the backbone of your preparation.",
  "💡 Revise previous year questions daily — pattern recognition is key.",
  "💡 Take at least 2 mock tests weekly to build exam temperament.",
];

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-primary via-blue-bright to-indigo-600 z-[100] origin-left shadow-[0_0_10px_rgba(26,115,232,0.5)]" style={{ scaleX }} />;
}

export default function DashboardPage() {
  const { isAuthenticated, isLoading, user, logout } = useAuth();
  const router = useRouter();
  const [greeting, setGreeting] = useState("Hello");
  const [tipIndex, setTipIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  // Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });
  const rotateX = useTransform(springY, [-300, 300], [4, -4]);
  const rotateY = useTransform(springX, [-300, 300], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { if (!isLoading && !isAuthenticated) router.replace("/"); }, [isAuthenticated, isLoading, router]);
  useEffect(() => {
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening");
  }, []);
  useEffect(() => {
    const t = setInterval(() => setTipIndex(p => (p + 1) % tips.length), 5000);
    return () => clearInterval(t);
  }, []);

  if (isLoading) return <div className="min-h-screen bg-[#0a1628] flex items-center justify-center"><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-14 h-14 border-4 border-blue-bright border-t-transparent rounded-full" /></div>;
  if (!isAuthenticated) return null;

  const navItems = [
    { label: "Dashboard", href: "/homepage", icon: "HomeIcon", active: true },
    { label: "Library", href: "#", icon: "BuildingLibraryIcon" },
    { label: "Study Material", href: "/study-material", icon: "BookOpenIcon" },
    { label: "MCQs", href: "/test-series", icon: "PencilSquareIcon" },
  ];

  return (
    <div className="bg-cream min-h-screen text-navy-dark">
      <PremiumHeader />

      {/* ─── SCROLL PROGRESS ─── */}
      <ScrollProgressBar />

      <div className="h-24" />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">

        {/* ─── STAGGER ENTRANCE ─── */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="space-y-12"
        >
          {/* ─── HERO ─── */}
          <motion.div
            variants={popUp}
            onMouseMove={handleMouseMove}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative bg-gradient-to-br from-navy-dark via-[#1a3a6a] to-blue-primary rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-2xl group"
          >
            {/* Dynamic Light Rays */}
            <motion.div
              animate={{
                opacity: [0.1, 0.2, 0.1],
                scale: [1, 1.1, 1],
                rotate: [0, 45, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)] pointer-events-none"
            />

            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
              <div className="flex-1">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-block px-4 py-1.5 bg-blue-primary/20 backdrop-blur-md border border-blue-primary/30 text-blue-bright text-[10px] font-[1000] rounded-full uppercase tracking-widest mb-6"
                >
                  🚀 Learning Hub
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-6xl font-[1000] text-white leading-[0.9] mb-4"
                >
                  {greeting}, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-bright to-blue-400">
                    {user?.name?.split(" ")[0] || "Aspirant"}
                  </span>!
                </motion.h1>

                <div className="flex gap-4 justify-center lg:justify-start mt-8">
                  <BannerStat val={47} lbl="Tests" emoji="✅" suf="" />
                  <BannerStat val={342} lbl="Rank" emoji="🏆" suf="" />
                  <BannerStat val={12} lbl="Streak" emoji="🔥" suf="d" />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white/5 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 max-w-sm text-left shadow-inner relative group/tip"
              >
                <div className="absolute inset-0 bg-blue-primary/10 rounded-[2.5rem] opacity-0 group-hover/tip:opacity-100 transition-opacity duration-500" />
                <p className="relative z-10 text-xs font-[900] text-blue-50 italic leading-relaxed min-h-[60px]">
                  &ldquo;{tips[tipIndex]}&rdquo;
                </p>
                <div className="relative z-10 mt-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center text-white text-2xl shadow-lg">
                    ✨
                  </div>
                  <div>
                    <p className="text-[10px] font-[1000] text-blue-bright uppercase tracking-tighter">Today's Goal</p>
                    <p className="text-lg font-[1000] text-white">Focus on Polity</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* ─── RESOURCES ─── */}
          <div className="grid md:grid-cols-3 gap-6">
            <ResourceQuickCard title="Digital Library" desc="Access 5,000+ curated books, journals and research papers." icon="FolderIcon" color="from-blue-500 to-indigo-600" delay={0.1} />
            <ResourceQuickCard title="Study Material" desc="Download expert PDF notes and formula sheets." icon="BookIcon" color="from-amber-400 to-orange-500" delay={0.2} />
            <ResourceQuickCard title="MCQ Practice" desc="Sharpen topics with 10,000+ topic-wise MCQs." icon="PencilSquareIcon" color="from-rose-500 to-pink-600" delay={0.3} />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-12">
              <div className="space-y-6">
                <h2 className="text-2xl font-[1000] px-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-light flex items-center justify-center">
                    <Icon name="BookOpenIcon" className="text-blue-primary" />
                  </div>
                  Active Courses
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {enrolledCourses.map((course, idx) => (
                    <CourseCard key={course.id} course={course} idx={idx} />
                  ))}
                </div>
              </div>
              <StreakHeatmap />
            </div>

            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-[3rem] border border-blue-100 p-10 shadow-premium text-center relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-primary/5 rounded-full blur-2xl -translate-x-8 -translate-y-8" />
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-7xl mb-6 drop-shadow-2xl"
                >
                  👑
                </motion.div>
                <h3 className="text-2xl font-[1000] mb-2 text-navy-dark">Silver Tier</h3>
                <p className="text-sm font-bold text-slate-400 mb-8">Top <span className="text-blue-primary">12%</span> this week!</p>
                <div className="w-full h-3 bg-blue-pale rounded-full overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "85%" }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="absolute h-full bg-gradient-to-r from-blue-primary to-blue-bright shadow-[0_0_10px_rgba(26,115,232,0.4)]"
                  />
                </div>
              </motion.div>

              <div className="bg-white rounded-[3rem] border border-blue-100 p-8 shadow-premium">
                <h3 className="text-lg font-[1000] mb-8 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-light flex items-center justify-center">
                    <Icon name="ArrowTrendingUpIcon" size={16} className="text-blue-primary" />
                  </div>
                  Overall Progress
                </h3>
                <div className="space-y-8">
                  {weeklyGoals.map((g, i) => {
                    const pct = Math.round((g.current / g.target) * 100);
                    return (
                      <div key={g.label} className="group/stat">
                        <div className="flex justify-between items-center mb-3">
                          <p className="text-sm font-[1000] text-navy-light group-hover/stat:text-navy-dark transition-colors">{g.label}</p>
                          <p className="text-xs font-900 text-blue-primary bg-blue-light px-2 py-0.5 rounded-md">{pct}%</p>
                        </div>
                        <div className="h-2.5 bg-blue-pale rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className={`h-full bg-gradient-to-r ${g.gradient} rounded-full`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}