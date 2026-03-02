"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import AppLogo from "@/components/ui/AppLogo";
import Icon from "@/components/ui/AppIcon";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { href: "/homepage", label: "Home", icon: "HomeIcon" },
  { href: "/test-series", label: "Test Series", icon: "AcademicCapIcon" },
  { href: "/study-material", label: "Study Material", icon: "BookOpenIcon" },
  { href: "/profile", label: "Profile", icon: "UserIcon" },
];

const examCategories = [
  { label: "UPSC CSE", color: "bg-blue-100 text-blue-700 border-blue-200" },
  { label: "TNPSC", color: "bg-green-100 text-green-700 border-green-200" },
  { label: "SSC CGL", color: "bg-purple-100 text-purple-700 border-purple-200" },
  { label: "IBPS PO", color: "bg-orange-100 text-orange-700 border-orange-200" },
  { label: "RRB NTPC", color: "bg-red-100 text-red-700 border-red-200" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [streakCount] = useState(14);

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-white/90 backdrop-blur-2xl shadow-premium border-b border-blue-light" : "bg-transparent"
      )}
    >
      {/* Top exam strip */}
      <div className="hidden md:flex items-center justify-center gap-3 py-1.5 bg-navy-dark border-b border-navy-light/50">
        <span className="text-[10px] font-900 text-slate-400 uppercase tracking-widest">Covering All Exams:</span>
        {examCategories.map((exam) => (
          <span key={exam.label} className={cn("exam-pill border", exam.color)}>
            {exam.label}
          </span>
        ))}
        <span className="text-[10px] font-500 text-slate-500">& 50+ more</span>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 transition-all duration-500">
          {/* Logo */}
          <Link href="/homepage" className="flex items-center gap-3 md:gap-4 group relative z-10">
            <AppLogo
              size={36}
              text="GovExam"
              iconName="AcademicCapIcon"
              className="group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col -ml-1">
              <span className="text-xl md:text-2xl font-900 tracking-tighter text-navy-dark leading-none">GovExam</span>
              <span className="text-[9px] font-700 text-blue-primary uppercase tracking-widest">Portal</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-800 transition-all duration-300",
                    isActive
                      ? "text-blue-primary"
                      : "text-navy-dark/60 hover:text-navy-dark hover:bg-blue-pale/50"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-blue-primary/8 rounded-xl border border-blue-primary/20"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon name={link.icon} size={18} />
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4 relative z-10">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-amber-light/80 rounded-xl border border-amber-200/50 cursor-pointer shadow-sm"
            >
              <span className="text-xl animate-streak-fire">🔥</span>
              <span className="font-mono text-base font-900 text-amber-700">{streakCount}</span>
            </motion.div>

            {/* User avatar & logout */}
            {user && (
              <div className="flex items-center gap-3">
                <Link href="/profile" className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-primary to-blue-deep flex items-center justify-center text-white text-xs font-900 shadow-sm hover:scale-110 transition-transform">
                  {user.name?.charAt(0).toUpperCase() || "U"}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-800 text-red-500 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-200"
                >
                  <Icon name="ArrowRightStartOnRectangleIcon" size={16} />
                  Logout
                </button>
              </div>
            )}

            <Link href="/test-series" className="btn-primary py-3 px-7 rounded-xl shadow-glow text-sm font-900 tracking-wide uppercase">
              Start Free Test
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative z-10 p-2.5 text-navy-dark bg-white/90 backdrop-blur-md rounded-xl border border-blue-light shadow-sm active:scale-90 transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Icon name={mobileOpen ? "XMarkIcon" : "Bars3Icon"} size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-navy-dark/60 backdrop-blur-md z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-50 p-6 pt-24 shadow-2xl overflow-y-auto"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-2xl text-lg font-800 transition-all shadow-sm border border-transparent",
                      pathname === link.href
                        ? "bg-blue-primary text-white shadow-blue-primary/20"
                        : "text-navy-dark hover:bg-blue-pale border-blue-light/30"
                    )}
                  >
                    <Icon name={link.icon} size={24} />
                    {link.label}
                  </Link>
                ))}
              </div>
              {/* Mobile exam tags */}
              <div className="mt-8 pt-6 border-t border-blue-light">
                <p className="text-[10px] font-900 uppercase tracking-widest text-slate-400 mb-3">Exams Covered</p>
                <div className="flex flex-wrap gap-2">
                  {["UPSC", "TNPSC", "SSC", "IBPS", "RRB", "MPSC", "KPSC", "UPPSC"].map((e) => (
                    <span key={e} className="px-3 py-1 bg-blue-pale text-blue-primary text-xs font-900 rounded-lg border border-blue-primary/20">{e}</span>
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <Link href="/test-series" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center py-4 rounded-2xl text-base shadow-xl">
                  Start Free Test
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}