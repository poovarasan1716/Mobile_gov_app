"use client";

import React from "react";
import Link from "next/link";
import Icon from "@/components/ui/AppIcon";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 text-center">
            <div className="relative mb-8">
                <h1 className="text-[12rem] font-800 text-teal-primary/5 select-none leading-none">
                    404
                </h1>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl" role="img" aria-label="Detective">🕵️‍♂️</span>
                </div>
            </div>

            <h2 className="text-3xl font-700 text-navy-dark mb-4">
                Page Not Found
            </h2>
            <p className="text-slate-500 max-w-sm mx-auto mb-10 font-500">
                The resources you are looking for might have been moved or are temporarily unavailable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Link href="/" className="btn-primary">
                    <Icon name="HomeIcon" size={18} />
                    Go to Homepage
                </Link>
                <Link href="/test-series" className="btn-secondary">
                    Browse Test Series
                </Link>
            </div>
        </div>
    );
}