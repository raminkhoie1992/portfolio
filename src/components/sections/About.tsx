"use client";

import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { aboutData } from "@/data/about";

export default function About() {
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <Section id="about" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a2e] to-[#050510]" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-neon-blue/10 rounded-full blur-[100px]" />

      <Container className="relative z-10">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden border border-neon-purple/20">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Ramin - Senior Frontend Developer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="text-sm uppercase tracking-widest text-neon-purple">
                About Me
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-text-primary mt-4">
                Turning Complex Problems into{" "}
                <span className="bg-gradient-to-r from-neon-purple to-neon-cyan bg-clip-text text-transparent">
                  Elegant Solutions
                </span>
              </h2>
            </div>

            {aboutData.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-text-secondary leading-relaxed transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(i + 2) * 100}ms` }}
              >
                {p}
              </p>
            ))}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              {aboutData.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${(i + 5) * 100}ms` }}
                >
                  <div className="text-3xl font-bold text-neon-purple">
                    <AnimatedCounter target={parseInt(stat.value) || 0} />
                  </div>
                  <div className="text-xs text-text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}