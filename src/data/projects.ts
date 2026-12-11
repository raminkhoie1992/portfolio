export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  role: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
  featured?: boolean;
  year: string;
}

export const projectsData: Project[] = [
  {
    id: "project-1",
    slug: "aura-fashion",
    title: "E-Commerce Platform",
    subtitle: "Next.js • Stripe • PostgreSQL",
    description: "A full-stack e-commerce platform with real-time inventory management.",
    longDescription: "Built a scalable e-commerce solution handling 10K+ daily users. Implemented server-side rendering for SEO, real-time inventory with WebSockets, and seamless Stripe integration. Achieved 98 Lighthouse score and sub-2s load times.",
    role: "Lead Frontend Developer",
    technologies: ["Next.js 14", "TypeScript", "Tailwind CSS", "Stripe", "PostgreSQL", "Prisma"],
    liveUrl: "#",
    githubUrl: "#",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80",
    featured: true,
    year: "2024",
  },
  {
    id: "project-2",
    slug: "comming-soon",
    title: "SaaS Dashboard",
    subtitle: "React • D3.js • Node.js",
    description: "Analytics dashboard with real-time data visualization.",
    longDescription: "Designed and developed a comprehensive analytics dashboard for a B2B SaaS product. Integrated D3.js for custom charts, implemented real-time data updates, and created an intuitive UX for complex data.",
    role: "Senior Frontend Developer",
    technologies: ["React", "TypeScript", "D3.js", "Node.js", "WebSocket"],
    liveUrl: "#",
    githubUrl: "#",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    year: "2024",
  },
  {
    id: "project-3",
    slug: "comming-soon",
    title: "Portfolio CMS",
    subtitle: "Next.js • Sanity • Vercel",
    description: "Headless CMS-powered portfolio for creative professionals.",
    longDescription: "Built a flexible portfolio platform using Sanity as headless CMS. Features include dynamic layouts, image optimization, and a custom block editor for content creators.",
    role: "Full Stack Developer",
    technologies: ["Next.js", "Sanity", "TypeScript", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
    year: "2023",
  },
  {
    id: "project-4",
    slug: "comming-soon",
    title: "Mobile Banking App",
    subtitle: "React Native • TypeScript",
    description: "Cross-platform banking app with biometric authentication.",
    longDescription: "Developed a secure mobile banking application with biometric auth, real-time transaction notifications, and an intuitive UI. Implemented offline-first architecture with local storage sync.",
    role: "Frontend Developer",
    technologies: ["React Native", "TypeScript", "Redux", "Firebase"],
    liveUrl: "#",
    githubUrl: "#",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    year: "2023",
  },
  {
    id: "project-5",
    slug: "comming-soon",
    title: "AI Chat Interface",
    subtitle: "Next.js • OpenAI • Tailwind",
    description: "Conversational AI interface with streaming responses.",
    longDescription: "Created a modern chat interface for an AI assistant. Implemented streaming responses with typewriter effect, conversation history, and markdown rendering. Optimized for mobile with gesture controls.",
    role: "Frontend Developer",
    technologies: ["Next.js", "OpenAI API", "Tailwind CSS", "TypeScript"],
    liveUrl: "#",
    githubUrl: "#",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    year: "2024",
  },
];