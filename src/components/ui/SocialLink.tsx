interface SocialLinkProps {
  name: string;
  url: string;
  icon: React.ReactNode;
}

export default function SocialLink({ name, url, icon }: SocialLinkProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-purple/40 hover:bg-white/10 transition-all duration-300"
    >
      <div className="w-10 h-10 rounded-lg bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center text-neon-purple group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <div className="text-sm font-medium text-text-primary">{name}</div>
        <div className="text-xs text-text-muted">@ramin</div>
      </div>
    </a>
  );
}