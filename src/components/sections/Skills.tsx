"use client";

import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import SkillCard from "@/components/ui/SkillCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { skillsData, categoryLabels, categoryIcons } from "@/data/skills";

export default function Skills() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const categories = Object.keys(categoryLabels) as Array<keyof typeof categoryLabels>;

  return (
    <Section id="skills" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#0a0a2e] to-[#050510]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-neon-purple/15 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-neon-blue/15 rounded-full blur-[100px] animate-float" style={{ animationDelay: "3s" }} />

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
              Tech Stack
            </span>
            <span className="w-12 h-px bg-neon-purple" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-primary mb-4">
            Tools I{" "}
            <span className="bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan bg-clip-text text-transparent">
              Master
            </span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            The technologies I use daily to build performant, scalable, and beautiful web applications.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {categories.map((category, catIndex) => {
            const categorySkills = skillsData.filter(
              (skill) => skill.category === category
            );

            return (
              <div
                key={category}
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${catIndex * 150}ms` }}
              >
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{categoryIcons[category]}</span>
                  <h3 className="text-xl font-semibold text-text-primary">
                    {categoryLabels[category]}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-neon-purple/50 to-transparent ml-4" />
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categorySkills.map((skill, skillIndex) => (
                    <SkillCard
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      index={skillIndex}
                      isVisible={isVisible}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}