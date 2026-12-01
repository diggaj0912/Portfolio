import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from '../components/Nav';
import { SocialRow } from '../components/Socials';
import { profile } from '../config/profile';
import { scrollToId } from '../lib/scroll';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12">
      <div className="container-site">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-semibold tracking-tight">{profile.name}</p>
            <p className="mt-1 text-sm text-fog-400">{profile.headline}</p>
            <SocialRow className="mt-6" />
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fog-400">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }} className="link-underline hover:text-fog-50">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-white/[0.06] pt-6 text-xs text-fog-500">
          <p>© {new Date().getFullYear()} {profile.name}. Designed & built by hand.</p>
          <button type="button" onClick={() => scrollToId('top')} className="group flex items-center gap-2 hover:text-fog-50" aria-label="Back to top">
            Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
