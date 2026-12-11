"use client";

import { useState } from "react";

interface SkillCardProps {
  name: string;
  level: number;
  index: number;
  isVisible: boolean;
}

export default function SkillCard({ name, level, index, isVisible }: SkillCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative p-5 rounded-xl transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 rounded-xl bg-bg-surface/40 backdrop-blur-sm border border-white/5 group-hover:border-neon-purple/40 transition-all duration-300" />
      
      {/* Glow on hover */}
      <div
        className={`absolute inset-0 rounded-xl bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 blur-xl transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Top highlight line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Content */}
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <span className="text-text-primary font-semibold text-sm group-hover:text-neon-purple transition-colors">
            {name}
          </span>
          <span className="text-xs text-text-muted font-mono">
            {level}%
          </span>
        </div>

        {/* Progress bar track */}
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan transition-all duration-1000 ease-out relative"
            style={{
              width: isVisible ? `${level}%` : "0%",
              transitionDelay: `${index * 50 + 300}ms`,
            }}
          >
            {/* Shimmer effect on bar */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]" />
          </div>
        </div>
      </div>
    </div>
  );
}