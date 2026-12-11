"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectModal from "@/components/ui/ProjectModal";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { projectsData, type Project } from "@/data/projects";

export default function Projects() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <Section id="projects" className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#0a0a2e] to-[#050510]" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(168, 85, 247, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(168, 85, 247, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating orbs */}
        <div className="absolute top-40 left-20 w-96 h-96 bg-neon-purple/15 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-neon-blue/15 rounded-full blur-[100px] animate-float" style={{ animationDelay: "2s" }} />

        <Container className="relative z-10">
          {/* Header */}
          <div
            ref={ref}
            className={`text-center mb-16 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-px bg-neon-purple" />
              <span className="text-sm uppercase tracking-widest text-neon-purple font-medium">
                Selected Work
              </span>
              <span className="w-12 h-px bg-neon-purple" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-4">
              Projects That{" "}
              <span className="bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan bg-clip-text text-transparent">
                Define Me
              </span>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              A curated collection of my recent work. Click on any project to explore the details.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isVisible={isVisible}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}