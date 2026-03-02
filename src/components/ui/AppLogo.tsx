"use client";

import React from 'react';
import AppIcon from './AppIcon';
import AppImage from './AppImage';
import { cn } from '@/lib/utils';

interface AppLogoProps {
  src?: string;
  text?: string;
  iconName?: string;
  size?: number;
  className?: string;
  onClick?: () => void;
}

export default function AppLogo({
  src,
  text,
  iconName = 'AcademicCapIcon',
  size = 36,
  className = '',
  onClick,
}: AppLogoProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 transition-all duration-300",
        onClick && "cursor-pointer hover:opacity-80 active:scale-95",
        className
      )}
      onClick={onClick}
    >
      <div className="relative group/logo shrink-0">
        <div className="absolute inset-0 bg-teal-primary/30 rounded-[1.2rem] blur-xl scale-0 group-hover/logo:scale-150 transition-transform duration-500" />
        <div className="relative w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-[1.2rem] md:rounded-[1.5rem] bg-teal-primary flex items-center justify-center shadow-[0_8px_30px_-5px_rgba(20,184,166,0.6)] border border-white/20">
          {src ? (
            <AppImage src={src} alt="Logo" width={size} height={size} className="rounded-xl" />
          ) : (
            <AppIcon name={iconName} size={size} className="text-white" />
          )}
        </div>
      </div>

      {text && (
        <span className="text-xl md:text-2xl lg:text-4xl font-900 text-navy-dark tracking-tighter leading-none">
          {text}
        </span>
      )}
    </div>
  );
}
