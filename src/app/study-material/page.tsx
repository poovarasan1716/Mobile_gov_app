"use client";

import React, { useState, useEffect } from "react";
import PremiumHeader from "@/components/PremiumHeader";
import Footer from "@/components/Footer";
import Icon from "@/components/ui/AppIcon";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import MaterialCard, { MaterialData } from "./components/MaterialCard";

/* ─── Data ─── */
const subjects = [
  { id: "all", label: "Full Library", emoji: "📚", count: 340, gradient: "from-blue-600 to-blue-800" },
  { id: "polity", label: "Indian Polity", emoji: "⚖️", count: 48, gradient: "from-blue-500 to-indigo-600" },
  { id: "history", label: "History", emoji: "🏛️", count: 52, gradient: "from-amber-500 to-orange-600" },
  { id: "geography", label: "Geography", emoji: "🌍", count: 44, gradient: "from-emerald-500 to-teal-600" },
  { id: "economics", label: "Economics", emoji: "📈", count: 56, gradient: "from-indigo-500 to-blue-600" },
  { id: "science", label: "Science & Tech", emoji: "🔬", count: 38, gradient: "from-purple-500 to-violet-600" },
  { id: "environment", label: "Environment", emoji: "🌿", count: 42, gradient: "from-green-500 to-emerald-600" },
  { id: "current-affairs", label: "Current Affairs", emoji: "🗞️", count: 60, gradient: "from-rose-500 to-pink-600" },
];

const allMaterials: MaterialData[] = [
  { id: "polity-laxmikanth-notes", title: "M. Laxmikanth — Indian Polity Complete Notes", description: "Chapter-wise notes covering all constitutional provisions, amendments, and landmark SC judgements.", subject: "polity", type: "Notes", pages: 284, downloadCount: 48200, bookmarkCount: 12400, difficulty: "Intermediate", tags: ["Constitution", "Parliament", "Judiciary"], author: "UPSCPrep Editorial", updatedAt: "Jan 2026", isFeatured: true, fileSize: "18.4 MB", previewPages: 12 },
  { id: "polity-pyq-2015-2024", title: "Polity PYQs 2015–2024 — Solved & Explained", description: "All previous year questions on Polity with answer keys, detailed explanations, and frequency analysis.", subject: "polity", type: "PYQ Papers", pages: 96, downloadCount: 36700, bookmarkCount: 9800, difficulty: "Advanced", tags: ["PYQ", "Constitutional Law"], author: "Rajiv Ahuja, Ex-IAS", updatedAt: "Feb 2026", isNew: true, fileSize: "6.2 MB", previewPages: 8 },
  { id: "history-spectrum-notes", title: "Spectrum Modern History — Concise Notes", description: "Condensed notes from Spectrum covering 1857 to Independence. Timeline charts included.", subject: "history", type: "Notes", pages: 142, downloadCount: 41800, bookmarkCount: 11200, difficulty: "Foundation", tags: ["Modern India", "Freedom Struggle"], author: "UPSCPrep Editorial", updatedAt: "Dec 2025", fileSize: "9.8 MB", previewPages: 10 },
  { id: "economics-ramesh-singh", title: "Indian Economy — Ramesh Singh Key Concepts", description: "Topic-wise summary of Indian Economy covering planning, banking, trade, and poverty.", subject: "economics", type: "Notes", pages: 176, downloadCount: 38100, bookmarkCount: 10200, difficulty: "Intermediate", tags: ["GDP", "Banking"], author: "Meera Pillai, IES", updatedAt: "Feb 2026", isNew: true, fileSize: "11.2 MB", previewPages: 10 },
  { id: "science-tech-notes", title: "Science & Tech — Current Developments 2025", description: "Space tech, biotech, defence, AI/ML, and emerging technologies mapped to UPSC syllabus.", subject: "science", type: "Notes", pages: 88, downloadCount: 27600, bookmarkCount: 7100, difficulty: "Intermediate", tags: ["ISRO", "AI"], author: "UPSCPrep Editorial", updatedAt: "Feb 2026", isNew: true, fileSize: "5.8 MB", previewPages: 6 },
  { id: "environment-shankar-ias", title: "Environment & Ecology — Shankar IAS Summary", description: "Complete notes on biodiversity, climate change, pollution, and international conventions.", subject: "environment", type: "Notes", pages: 132, downloadCount: 31900, bookmarkCount: 8400, difficulty: "Foundation", tags: ["Biodiversity", "Climate Change"], author: "UPSCPrep Editorial", updatedAt: "Jan 2026", fileSize: "8.6 MB", previewPages: 8 },
];

/* ─── Floating Icon ─── */
function FloatingIcon({ icon, size = 40, top, left, delay = 0, duration = 4 }: any) {
  return (
    <motion.div initial={{ y: 0 }} animate={{ y: [0, -20, 0], rotate: [0, 8, -8, 0] }} transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }} className="absolute z-0 pointer-events-none opacity-[0.1]" style={{ top, left }}>
      <Icon name={icon} size={size} className="text-white" />
    </motion.div>
  );
}

export default function StudyMaterialPage() {
  const [activeSubject, setActiveSubject] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Parallax for Hero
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
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredMaterials = allMaterials.filter(m => {
    const matchSubject = activeSubject === "all" || m.subject === activeSubject;
    const matchSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || m.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchSubject && matchSearch;
  });

  return (
    <div className="bg-cream min-h-screen text-navy-dark">
      <PremiumHeader />

      <div className="h-24" />

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* ─── 3D PARALLAX HERO ─── */}
        <motion.div
          onMouseMove={handleMouseMove}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-gradient-to-br from-[#0a1628] to-[#1a3a6a] rounded-[3rem] p-12 md:p-20 overflow-hidden shadow-2xl"
        >
          {/* Decorative Mesh Background */}
          <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} transition={{ duration: 25, repeat: Infinity }} className="absolute -top-1/2 -right-1/2 w-full h-full bg-blue-bright/10 rounded-full blur-[120px]" />
          <FloatingIcon icon="BookOpenIcon" top="15%" left="5%" delay={0} size={60} />
          <FloatingIcon icon="DocumentDuplicateIcon" top="20%" left="85%" delay={1} size={80} />

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="inline-block px-5 py-2 bg-blue-primary text-white text-[10px] font-[1000] rounded-full uppercase tracking-[0.2em] shadow-xl shadow-blue-primary/40 mb-8">
              🏛️ Knowledge Repository
            </span>
            <h1 className="text-5xl md:text-7xl font-[1000] text-white leading-tight mb-6" style={{ transform: "translateZ(50px)" }}>
              The Digital <span className="text-blue-bright italic">Library</span>.
            </h1>
            <p className="text-slate-300 font-bold max-w-2xl text-base md:text-lg mb-10 leading-relaxed">
              Master every subject with precision. Access over <span className="text-white">5,000+ curated PDFs</span>, topper notes, and research-grade study materials updated for 2026.
            </p>

            {/* Smart Search Bar */}
            <div className="relative w-full max-w-xl group/search">
              <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                <Icon name="MagnifyingGlassIcon" size={20} className="text-blue-primary group-focus-within/search:scale-120 transition-transform" />
              </div>
              <input
                type="text"
                placeholder="Search by topic, keyword or topper name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-16 bg-white border-2 border-transparent focus:border-blue-primary/50 text-navy-dark px-16 rounded-[1.5rem] font-800 text-sm shadow-2xl transition-all outline-none"
              />
              <button className="absolute right-3 top-2 bottom-2 bg-blue-primary text-white px-6 rounded-2xl font-[1000] text-xs shadow-lg hover:bg-blue-bright transition-all">
                Search Hub
              </button>
            </div>
          </div>
        </motion.div>

        {/* ─── BENTO-GRID SUBJECTS ─── */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {subjects.map((sub, idx) => (
            <motion.button
              key={sub.id}
              onClick={() => setActiveSubject(sub.id)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "group relative p-6 rounded-[2rem] border transition-all duration-300 overflow-hidden",
                activeSubject === sub.id
                  ? "bg-navy-dark border-blue-primary shadow-xl"
                  : "bg-white border-blue-100 hover:border-blue-primary/30 shadow-sm"
              )}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${sub.gradient} opacity-0 group-hover:opacity-[0.05] transition-opacity`} />
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center text-3xl shadow-inner",
                  activeSubject === sub.id ? "bg-white/10" : "bg-blue-pale/50"
                )}>
                  {sub.emoji}
                </div>
                <span className={cn(
                  "text-[10px] font-[1000] uppercase tracking-tighter whitespace-nowrap",
                  activeSubject === sub.id ? "text-white" : "text-navy-dark"
                )}>
                  {sub.label}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* ─── MATERIALS FEED ─── */}
        <div className="space-y-8">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-primary/10 flex items-center justify-center text-blue-primary shadow-sm ring-1 ring-blue-100">
                <Icon name="FolderIcon" size={20} />
              </div>
              <h2 className="text-2xl font-[1000] text-navy-dark tracking-tight">
                {activeSubject === 'all' ? 'Featured Collections' : subjects.find(s => s.id === activeSubject)?.label}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-900 text-slate-400 bg-white px-3 py-1 rounded-full border border-blue-50 shadow-sm">
                {filteredMaterials.length} Items Found
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredMaterials.map((m, idx) => (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <MaterialCard material={m} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredMaterials.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
              <div className="text-6xl mb-4">🔦</div>
              <h3 className="text-xl font-[1000] text-navy-dark mb-2">No materials found</h3>
              <p className="text-sm font-800 text-slate-400">Try searching for a different keyword or subject</p>
            </motion.div>
          )}
        </div>

        {/* ─── REQUEST CTA SECTION ─── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2.5rem] p-10 border border-blue-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-primary/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
          <div className="flex flex-col md:flex-row items-center gap-6 relative z-10 text-center md:text-left">
            <div className="w-16 h-16 rounded-[1.5rem] bg-blue-pale/50 flex items-center justify-center text-4xl shadow-inner">📬</div>
            <div>
              <h3 className="text-xl font-[1000] text-navy-dark mb-1">Missing something?</h3>
              <p className="text-sm font-800 text-slate-400 max-w-md">
                Our editorial team adds 10+ new materials daily. If you can&apos;t find specific notes, just let us know.
              </p>
            </div>
          </div>
          <div className="flex gap-4 relative z-10 shrink-0">
            <motion.button whileHover={{ y: -3 }} className="px-8 py-4 bg-navy-dark text-white rounded-2xl text-xs font-[1000] shadow-xl hover:bg-black transition-all">
              Request Notes
            </motion.button>
            <motion.button whileHover={{ y: -3 }} className="px-8 py-4 border-2 border-blue-100 text-blue-primary rounded-2xl text-xs font-[1000] bg-white hover:bg-blue-50 transition-all">
              Explore Archives
            </motion.button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}