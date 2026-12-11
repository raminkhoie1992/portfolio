interface SocialIconProps {
  url: string;
  label: string;
  children: React.ReactNode;
}

export default function SocialIcon({ url, label, children }: SocialIconProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-text-muted hover:text-neon-purple hover:border-neon-purple/40 hover:bg-neon-purple/10 transition-all duration-300 hover:-translate-y-1"
    >
      {children}
    </a>
  );
}