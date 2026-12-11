interface TechHighlightCardProps {
  title: string;
  description: string;
  index: number;
  isVisible: boolean;
}

export default function TechHighlightCard({ title, description, index, isVisible }: TechHighlightCardProps) {
  return (
    <div
      className={`group relative p-8 rounded-2xl bg-bg-surface/50 border border-white/5 backdrop-blur-sm transition-all duration-700 hover:border-neon-purple/40 hover:-translate-y-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Glow effect on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-purple/10 to-neon-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-lg bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          <svg className="w-6 h-6 text-neon-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        
        <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-neon-purple transition-colors">
          {title}
        </h3>
        
        <p className="text-text-secondary leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </div>
  );
}