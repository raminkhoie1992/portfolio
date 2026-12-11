interface FooterLinkProps {
  href: string;
  label: string;
}

export default function FooterLink({ href, label }: FooterLinkProps) {
  return (
    <li>
      <a
        href={href}
        className="text-text-muted hover:text-neon-purple transition-colors duration-300 text-sm"
      >
        {label}
      </a>
    </li>
  );
}