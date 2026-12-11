"use client";

import { useState, useEffect } from "react";

interface Star {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

export default function HeroBackground() {
  const [stars, setStars] = useState<Star[]>([]);

  // تولید ستاره‌ها در useEffect (بعد از mount)
  useEffect(() => {
    setStars(
      Array.from({ length: 100 }, (_, i) => ({
        id: i,
        size: Math.random() * 2 + 0.5,
        x: Math.random() * 100,
        y: Math.random() * 80,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 3,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Layer 1: Deep Space Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#0a0a2e] to-[#0f0f3d]" />

      {/* Layer 2: Ambient Glows */}
      <div className="absolute top-1/4 right-1/3 w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[100px]" />

      {/* Layer 3: Stars */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              left: `${star.x}%`,
              top: `${star.y}%`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Layer 4: Mountain Image */}
      <div className="absolute bottom-0 right-0 w-[55%] h-[75%] md:w-[50%] md:h-[80%]">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80"
          alt="Mountain"
          className="w-full h-full object-cover"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 30%)",
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 30%)",
          }}
        />
      </div>

      {/* Layer 5: Fog */}
      <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-[#050510] via-[#050510]/80 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[15%] bg-[#050510]" />
    </div>
  );
}