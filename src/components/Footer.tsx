"use client";

import React from "react";
import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import Icon from "@/components/ui/AppIcon";

const footerLinks = [
  {
    title: "Central Govt Exams",
    links: [
      { label: "UPSC CSE (IAS/IPS)", href: "/study-material" },
      { label: "SSC CGL / CHSL", href: "/test-series" },
      { label: "UPSC NDA / CDS", href: "/study-material" },
      { label: "UPSC CAPF AC", href: "/test-series" },
      { label: "SSC MTS / GD", href: "/test-series" },
    ],
  },
  {
    title: "Banking & Railway",
    links: [
      { label: "IBPS PO / Clerk", href: "/test-series" },
      { label: "SBI PO / Clerk", href: "/test-series" },
      { label: "RBI Grade B", href: "/test-series" },
      { label: "RRB NTPC / Group D", href: "/test-series" },
      { label: "RRB ALP / JE", href: "/test-series" },
    ],
  },
  {
    title: "State Exams (TNPSC etc.)",
    links: [
      { label: "TNPSC Group 1", href: "/study-material" },
      { label: "TNPSC Group 2 / 2A", href: "/study-material" },
      { label: "TNPSC Group 4", href: "/study-material" },
      { label: "TN TET / TRBT", href: "/study-material" },
      { label: "MPSC / KPSC / UPPSC", href: "/study-material" },
    ],
  },
  {
    title: "Official Resources",
    links: [
      { label: "UPSC Official Site", href: "https://upsc.gov.in", isExternal: true, desc: "Exam notifications & results" },
      { label: "TNPSC Official Site", href: "https://www.tnpsc.gov.in", isExternal: true, desc: "Tamil Nadu PSC notifications" },
      { label: "SSC Official Site", href: "https://ssc.nic.in", isExternal: true, desc: "SSC exam calendar" },
      { label: "PIB News Feed", href: "https://pib.gov.in", isExternal: true, desc: "Govt press releases" },
    ],
  },
];

const popularExams = ["UPSC", "TNPSC", "SSC CGL", "IBPS PO", "SBI PO", "RRB NTPC", "RBI Grade B", "MPSC"];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white pt-20 pb-10 border-t border-white/5">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Popular Exam Tags */}
        <div className="flex flex-wrap gap-2 mb-12 pb-10 border-b border-white/5">
          <span className="text-[10px] font-900 text-slate-500 uppercase tracking-widest self-center">Exams:</span>
          {popularExams.map((exam) => (
            <Link
              key={exam}
              href="/study-material"
              className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs font-800 text-slate-400 hover:bg-blue-primary hover:text-white hover:border-blue-primary transition-all duration-200"
            >
              {exam}
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <AppLogo text="GovExam" size={30} className="mb-6" />
            <p className="text-slate-400 text-sm leading-relaxed font-500 mb-6 max-w-xs">
              India's most complete government exam preparation portal. UPSC, TNPSC, SSC, IBPS, RRB and 50+ exams — all in one place.
            </p>
            <div className="flex gap-3">
              {['Twitter', 'Youtube', 'Instagram', 'Linkedin'].map((social) => (
                <Link
                  key={social}
                  href="/"
                  className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center hover:bg-blue-primary hover:text-white transition-all border border-white/10"
                  aria-label={`Follow us on ${social}`}
                >
                  <span className="sr-only">{social}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-current opacity-30" />
                </Link>
              ))}
            </div>
          </div>

          {/* Nav groups */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-900 uppercase tracking-[0.2em] text-blue-bright mb-6">{group.title}</h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group flex flex-col"
                      {...(link.isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span className="text-sm font-700 text-slate-300 group-hover:text-blue-bright transition-colors flex items-center gap-2">
                        {link.label}
                        {link.isExternal && <Icon name="ArrowTrendingUpIcon" size={10} className="rotate-45" />}
                      </span>
                      {link.desc && (
                        <span className="text-[10px] font-600 text-slate-500 mt-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                          {link.desc}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-slate-500 text-xs font-700 uppercase tracking-widest">
            © 2026 GovExam Portal. Crack Every Exam.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-primary/10 border border-blue-primary/20">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-bright animate-pulse" />
              <span className="text-[10px] font-900 text-blue-bright uppercase tracking-widest">All Systems Operational</span>
            </div>
            <p className="text-[10px] font-800 text-slate-500 uppercase tracking-widest opacity-50">v4.2.0</p>
          </div>
        </div>
      </div>
    </footer>
  );
}