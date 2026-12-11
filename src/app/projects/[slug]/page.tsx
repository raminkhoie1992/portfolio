import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { auraFashionData } from "@/data/case-studies/aura-fashion";
import TechHighlightCard from "@/components/ui/TechHighlightCard";

const projects = [auraFashionData];

// SEO Metadata
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project does not exist.",
    };
  }

  // بعد از دیپلوی، این آدرس را با دامنه واقعی خود جایگزین کنید
  const siteUrl = "https://your-domain.vercel.app"; 

  return {
    title: `${project.title} | Ramin - Senior Frontend Developer`,
    description: project.subtitle,
    openGraph: {
      title: project.title,
      description: project.subtitle,
      type: "website",
      url: `${siteUrl}/projects/${project.slug}`,
      images: [
        {
          url: project.images.hero,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
      siteName: "Ramin Portfolio",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.subtitle,
      images: [project.images.hero],
    },
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#0a0a2e] to-[#050510] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-neon-purple/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-neon-purple transition-colors group"
          >
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Projects
          </Link>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="px-3 py-1 rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20">
                {project.type}
              </span>
              <span className="text-text-muted">{project.year}</span>
              <span className="text-text-muted">•</span>
              <span className="text-text-muted">{project.role}</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-text-primary leading-tight">
              {project.title}
            </h1>
            
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl leading-relaxed">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-text-primary font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="relative mt-12 rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-neon-purple/10">
            <img
              src={project.images.hero}
              alt={`${project.title} Hero`}
              className="w-full h-[400px] md:h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-3xl font-bold text-text-primary">Overview</h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm uppercase tracking-widest text-neon-purple font-semibold">
              Technical Goals
            </h3>
            <div className="space-y-4">
              {project.technicalGoals.map((goal) => (
                <div key={goal.label} className="p-4 rounded-xl bg-bg-surface/50 border border-white/5">
                  <div className="text-xs text-text-muted mb-1">{goal.label}</div>
                  <div className="text-lg font-bold text-text-primary">{goal.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Highlights Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Engineering Challenges
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Deep dive into the technical decisions and solutions implemented during development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.technicalHighlights.map((highlight, index) => (
            <TechHighlightCard
              key={highlight.title}
              title={highlight.title}
              description={highlight.description}
              index={index}
              isVisible={true}
            />
          ))}
        </div>
      </section>

      {/* Footer Navigation */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link 
            href="/"
            className="px-6 py-3 rounded-full border border-white/10 text-text-primary hover:bg-white/5 transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            All Projects
          </Link>
          
          <div className="flex gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl === "#" ? "#" : project.liveUrl}
                target={project.liveUrl === "#" ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${
                  project.liveUrl === "#" 
                    ? "bg-white/5 text-text-muted cursor-not-allowed border border-white/10" 
                    : "bg-gradient-to-r from-neon-purple to-neon-blue text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                }`}
              >
                Live Demo {project.liveUrl !== "#" && "→"}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl === "#" ? "#" : project.githubUrl}
                target={project.githubUrl === "#" ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className={`px-6 py-3 rounded-full transition-all flex items-center gap-2 ${
                  project.githubUrl === "#"
                    ? "bg-white/5 text-text-muted cursor-not-allowed border border-white/10"
                    : "border border-white/20 text-white hover:bg-white/5"
                }`}
              >
                View Code {project.githubUrl !== "#" && "↗"}
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectLoading() {
  return (
    <div className="min-h-screen bg-background pt-40 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="h-4 w-32 bg-bg-surface rounded animate-pulse" />
        <div className="h-16 w-3/4 bg-bg-surface rounded animate-pulse" />
        <div className="h-8 w-1/2 bg-bg-surface rounded animate-pulse" />
        <div className="h-[500px] w-full bg-bg-surface rounded-2xl animate-pulse mt-12" />
      </div>
    </div>
  );
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Suspense fallback={<ProjectLoading />}>
        <ProjectContent params={params} />
      </Suspense>
    </main>
  );
}