"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
}

export default function ProjectCard({ project, index, isVisible }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const isFeatured = project.featured;

  // اگر slug معتبر نیست، لینک به صفحه اصلی می‌رود (یا می‌توانید غیرفعال کنید)
  const href = project.slug && project.slug !== "coming-soon" 
    ? `/projects/${project.slug}` 
    : "/#projects";

  return (
    <Link
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative block overflow-hidden rounded-2xl transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      } ${isFeatured ? "md:col-span-2" : ""} ${
        project.slug === "coming-soon" ? "cursor-not-allowed opacity-60" : ""
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Background glow on hover */}
      <div
        className={`absolute -inset-1 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan rounded-2xl opacity-0 blur-xl transition-opacity duration-500 ${
          isHovered && project.slug !== "coming-soon" ? "opacity-40" : ""
        }`}
      />

      {/* Card container */}
      <div className="relative h-full rounded-2xl overflow-hidden border border-white/10 group-hover:border-neon-purple/40 transition-all duration-300 bg-bg-surface">
        {/* Image */}
        <div className={`relative overflow-hidden ${isFeatured ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
          <img
            src={project.image}
            alt={project.title}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isHovered ? "scale-110" : "scale-100"
            }`}
          />

          {/* Overlay gradient */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-[#050510] via-[#050510]/60 to-transparent transition-opacity duration-500 ${
              isHovered ? "opacity-90" : "opacity-70"
            }`}
          />

          {/* Year badge */}
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs text-text-primary font-mono">
            {project.year}
          </div>

          {/* Featured badge */}
          {isFeatured && (
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-neon-purple/20 backdrop-blur-sm border border-neon-purple/40 text-xs text-neon-purple font-medium">
              ✦ Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div className="relative p-6 space-y-3">
          {/* Role tag */}
          <div
            className={`transition-all duration-500 ${
              isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="inline-block px-3 py-1 text-xs rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20">
              {project.role}
            </span>
          </div>

          {/* Title */}
          <h3 className={`font-bold text-text-primary transition-colors duration-300 ${
            isFeatured ? "text-2xl md:text-3xl" : "text-xl"
          } group-hover:text-neon-purple`}>
            {project.title}
          </h3>

          {/* Subtitle */}
          <p className="text-sm text-text-muted font-mono">
            {project.subtitle}
          </p>

          {/* Description */}
          <p className={`text-text-secondary text-sm leading-relaxed transition-all duration-500 ${
            isHovered ? "opacity-100 max-h-20" : "opacity-70 max-h-12"
          } overflow-hidden`}>
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.technologies.slice(0, isFeatured ? 5 : 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded-md bg-white/5 text-text-muted border border-white/5"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* View details hint */}
          <div
            className={`flex items-center gap-2 pt-4 text-sm text-neon-purple font-medium transition-all duration-500 ${
              isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
            }`}
          >
            <span>{project.slug === "coming-soon" ? "Coming Soon" : "View Case Study"}</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}