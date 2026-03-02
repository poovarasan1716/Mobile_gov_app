"use client";

import React, { useState, useEffect } from "react";
import { motion, LayoutGroup } from "framer-motion";
import Icon from "@/components/ui/AppIcon";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";

export default function PremiumHeader() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { label: "Dashboard", href: "/homepage", icon: "HomeIcon" },
        { label: "Courses", href: "/courses", icon: "RectangleGroupIcon" },
        { label: "Library", href: "/study-material", icon: "BuildingLibraryIcon" },
        { label: "Profile", href: "/profile", icon: "UserIcon" },
    ];

    return (
        <motion.header
            initial={{ y: -100 }} animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${scrolled ? "py-2 bg-white/70 backdrop-blur-2xl border-b border-blue-100/50 shadow-sm" : "py-4 bg-transparent"}`}
        >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white/40 backdrop-blur-md border border-white/40 rounded-[1.5rem] px-5 h-16 flex items-center justify-between relative overflow-hidden">
                    <Link href="/homepage" className="flex items-center gap-3 relative z-10 shrink-0">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-primary to-blue-bright flex items-center justify-center shadow-xl shadow-blue-primary/30">
                            <Icon name="AcademicCapIcon" size={22} className="text-white" />
                        </div>
                        <span className="text-xl font-[1000] tracking-tighter">GovExam<span className="text-blue-primary">Pro</span></span>
                    </Link>

                    <nav className="hidden lg:flex items-center bg-navy-dark/5 p-1 rounded-2xl relative z-10">
                        <LayoutGroup id="nav">
                            {navItems.map((it) => {
                                const isActive = pathname === it.href;
                                return (
                                    <Link
                                        key={it.label}
                                        href={it.href}
                                        className={`relative px-5 py-2 text-sm font-[900] transition-colors duration-300 ${isActive ? "text-blue-primary" : "text-navy-light/60 hover:text-navy-dark"}`}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="active-pill"
                                                className="absolute inset-0 bg-white rounded-xl shadow-sm border border-blue-50"
                                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                            />
                                        )}
                                        <span className="relative z-10 flex items-center gap-2">
                                            <Icon name={it.icon} size={15} />
                                            {it.label}
                                        </span>
                                    </Link>
                                );
                            })}
                        </LayoutGroup>
                    </nav>

                    <div className="flex items-center gap-4 relative z-10">
                        <motion.div
                            animate={{ width: searchFocused ? 200 : 40 }}
                            className="hidden md:flex items-center h-10 bg-blue-pale/50 border border-blue-50 rounded-2xl overflow-hidden px-2 gap-2 transition-all shadow-inner"
                        >
                            <Icon name="MagnifyingGlassIcon" size={18} className="text-blue-primary shrink-0" />
                            <input
                                type="text"
                                placeholder="Search..."
                                onFocus={() => setSearchFocused(true)}
                                onBlur={() => setSearchFocused(false)}
                                className="bg-transparent border-none outline-none text-xs font-800 placeholder:text-slate-400 w-full"
                            />
                        </motion.div>

                        <Link href="/profile" className="flex items-center gap-2.5 bg-white border border-blue-50 p-1 pr-4 rounded-2xl cursor-pointer shadow-sm hover:shadow-md transition-all group/profile">
                            <div className="w-9 h-9 rounded-xl bg-blue-primary flex items-center justify-center text-white text-xs font-900">
                                {user?.name?.charAt(0) || "U"}
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-xs font-[1000] leading-none">{user?.name?.split(" ")[0] || "Aspirant"}</p>
                                <p className="text-[9px] font-900 text-blue-primary mt-0.5">ELITE</p>
                            </div>
                        </Link>

                        <motion.button
                            whileHover={{ rotate: 90, scale: 1.1 }}
                            onClick={() => { logout(); router.replace("/"); }}
                            className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center text-coral hover:bg-coral hover:text-white transition-all"
                        >
                            <Icon name="ArrowRightStartOnRectangleIcon" size={18} />
                        </motion.button>
                    </div>
                </div>
            </div>
        </motion.header>
    );
}
