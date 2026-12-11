import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import { experienceData } from "@/data/experience";

export default function Experience() {
  return (
    <Section id="experience" className="relative">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Journey
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            My professional path and the milestones that shaped my career.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-purple via-neon-blue to-transparent" />

          <div className="space-y-12">
            {experienceData.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-6 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-neon-purple border-4 border-bg-deep neon-glow-purple" />

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"} pl-8 md:pl-0`}>
                  <span className="text-sm text-neon-purple font-medium">
                    {exp.year}
                  </span>
                  <h3 className="text-xl font-bold text-text-primary mt-1">
                    {exp.title}
                  </h3>
                  <p className="text-text-secondary text-sm mt-1">
                    {exp.company}
                  </p>
                  <p className="text-text-muted text-sm mt-2">
                    {exp.description}
                  </p>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}