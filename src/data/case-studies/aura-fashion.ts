export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  type: string; // نوع پروژه (مثلاً Independent Project)
  year: string;
  role: string;
  techStack: string[];
  
  // به جای متریک‌های تجاری، روی اهداف فنی تمرکز می‌کنیم
  technicalGoals: [
    { label: "Performance", value: "Lighthouse 98+" },
    { label: "Accessibility", value: "WCAG 2.1 AA" },
    { label: "Architecture", value: "Headless / ISR" },
  ];

  overview: string;
  
  technicalHighlights: {
    title: string;
    description: string;
  }[];

  liveUrl?: string;
  githubUrl?: string;
  
  images: {
    hero: string;
  };
}

export const auraFashionData: CaseStudy = {
  slug: "aura-fashion",
  title: "Modern E-commerce UI",
  subtitle: "A high-performance, accessible storefront built from scratch.",
  type: "Independent Showcase Project",
  year: "2024",
  role: "Frontend Developer & UI Engineer",
  techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "React", "Vercel"],
  
  technicalGoals: [
    { label: "Performance", value: "Lighthouse 98+" },
    { label: "Accessibility", value: "WCAG 2.1 AA" },
    { label: "Architecture", value: "Headless / ISR" },
  ],

  overview: "This project is a comprehensive, self-initiated e-commerce frontend designed to demonstrate advanced Next.js patterns, complex state management, and high-performance UI engineering. The focus was on building a scalable, accessible, and visually cinematic shopping experience without relying on heavy third-party UI libraries.",

  technicalHighlights: [
    {
      title: "Advanced Image Optimization",
      description: "Implemented a custom blur-up placeholder system and utilized Next.js Image component with custom loaders to serve modern formats (AVIF/WebP), significantly reducing the initial payload and improving Largest Contentful Paint (LCP)."
    },
    {
      title: "Complex State & URL Sync",
      description: "Architected a URL-synced state management system for product filters (size, color, price). This ensures that filter states are shareable, bookmarkable, and SEO-friendly without causing unnecessary client-side re-renders."
    },
    {
      title: "Cinematic & Accessible UI",
      description: "Designed a dark, immersive UI with custom CSS animations and SVG elements, while strictly maintaining keyboard navigation, focus management, and ARIA attributes for screen readers."
    }
  ],

  liveUrl: "ramindev.dev", 
  githubUrl: "https://gituhb.com", 
  
  images: {
    hero: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
  }
};