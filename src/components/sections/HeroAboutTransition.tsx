"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "./Hero";
import About from "./About";

gsap.registerPlugin(ScrollTrigger);

export default function HeroAboutTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const hero = heroRef.current;
      const about = aboutRef.current;
      if (!hero || !about) return;

      gsap.set(about, { opacity: 0, y: 80 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          pin: hero,
          pinSpacing: false,
        },
      });

      // Hero slides right + rotates out
      tl.to(hero, {
        x: "110%",
        rotationY: -25,
        scale: 0.85,
        opacity: 0,
        duration: 1,
        ease: "power2.inOut",
      });

      // About fades in from below
      tl.to(about, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      }, "-=0.3");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden"
      style={{ perspective: "1200px" }}
    >
      <div ref={heroRef} className="relative z-10">
        <Hero />
      </div>
      <div ref={aboutRef} className="relative z-0">
        <About />
      </div>
    </div>
  );
}