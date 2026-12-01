import { Mail } from 'lucide-react';
import { profile } from '../config/profile';
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons';

/** Social links built from config — any empty URL is skipped. */
export function useSocialLinks() {
  const { linkedin, github, x } = profile.socials;
  return [
    linkedin && { label: 'LinkedIn', href: linkedin, Icon: LinkedInIcon },
    github && { label: 'GitHub', href: github, Icon: GitHubIcon },
    x && { label: 'X', href: x, Icon: XIcon },
    profile.email && { label: 'Email', href: `mailto:${profile.email}`, Icon: ({ className }: { className?: string }) => <Mail className={className} strokeWidth={1.6} /> },
  ].filter(Boolean) as { label: string; href: string; Icon: (p: { className?: string }) => JSX.Element }[];
}

export function SocialRow({ className = '' }: { className?: string }) {
  const links = useSocialLinks();
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            aria-label={label}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-fog-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
