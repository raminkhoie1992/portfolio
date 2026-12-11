import Container from "@/components/layout/Container";
import NeonFrame from "@/components/ui/NeonFrame";
import FloatingPlanet from "@/components/ui/FloatingPlanet";
import HeroBackground from "./HeroBackground";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <HeroBackground />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-32">
          {/* Left Column: Content */}
          <div className="space-y-8 max-w-2xl">
            {/* Welcome Badge */}
            <div className="inline-flex items-center gap-2 text-text-secondary">
              <span className="text-sm tracking-wide">
                Welcome to my portfolio
              </span>
              <span className="text-neon-purple text-lg">✦</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
              <span className="block text-text-primary">Building the</span>
              <span className="block text-text-primary">
                Web,{" "}
                <span className="bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan bg-clip-text text-transparent">
                  Beautifully.
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-text-secondary max-w-xl leading-relaxed">
              I'm a Senior Frontend Developer specialized in{" "}
              <span className="text-text-primary font-medium">Next.js</span>,{" "}
              <span className="text-text-primary font-medium">React</span>,{" "}
              <span className="text-text-primary font-medium">TypeScript</span>{" "}
              and{" "}
              <span className="text-text-primary font-medium">Tailwind CSS</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="group px-8 py-4 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue text-white font-medium hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all flex items-center gap-2">
                Explore My Work
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              <button className="px-8 py-4 rounded-full border border-white/20 text-white font-medium hover:bg-white/5 transition-colors flex items-center gap-3">
                About Me
                <span className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center text-xs">
                  ▶
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="relative w-[380px] h-[480px]">
              {/* Neon Frame with Mountain */}
              <NeonFrame className="w-full h-full">
                <img
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80"
                  alt="Mountain peak"
                  className="w-full h-full object-cover"
                />
              </NeonFrame>

              {/* Floating Planet */}
              <FloatingPlanet />
            </div>
          </div>
        </div>
      </Container>

      {/* Tech Stack Pills - Bottom Right */}
      <div className="absolute bottom-8 right-8 hidden md:flex flex-col gap-2 z-10">
        {["Next.js", "React", "TypeScript", "Tailwind CSS"].map((tech) => (
          <div
            key={tech}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-xs text-text-secondary"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
            {tech}
          </div>
        ))}
      </div>

      {/* Scroll Indicator - Bottom Left */}
      <div className="absolute bottom-8 left-8 flex items-center gap-3 text-text-muted text-sm z-10">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
}