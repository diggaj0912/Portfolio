import { ArrowUpRight, Check, Copy, Download, Loader2, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Magnetic } from '../components/Magnetic';
import { Reveal, SplitReveal } from '../components/Reveal';
import { useSocialLinks } from '../components/Socials';
import { profile } from '../config/profile';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'opened';

export function Contact() {
  const links = useSocialLinks();
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if ((data.get('company_site') as string)?.length) return; // honeypot

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (profile.contactFormEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(profile.contactFormEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('sent');
        form.reset();
      } catch {
        setStatus('error');
      }
      return;
    }

    // No backend configured: hand off to the visitor's email client with everything pre-filled.
    const subject = encodeURIComponent(`Hello from ${name || 'your portfolio'}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ''}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('opened');
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="noise relative overflow-hidden py-28 sm:py-36 lg:py-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[-30%] left-1/2 h-[80vh] w-[110vw] -translate-x-1/2 rounded-[100%] bg-accent/20 blur-[160px]" />
        <div className="absolute bottom-[-10%] left-[20%] h-[40vh] w-[40vw] rounded-full bg-accent-blue/15 blur-[120px] animate-drift" />
      </div>

      <div className="container-site relative">
        <Reveal>
          <p className="eyebrow"><span className="font-mono text-accent-soft">10</span><span className="h-px w-8 bg-white/20" />Contact</p>
        </Reveal>
        <h2 id="contact-title" className="mt-8 max-w-5xl text-display-lg font-semibold">
          <SplitReveal text="Have an ambitious idea?" />{' '}
          <SplitReveal text="Let’s build something meaningful." delay={0.2} className="font-serif font-normal italic text-fog-200" />
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ── Direct channels ─────────────── */}
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-fog-400">
              Hiring for AI engineering or developer relations, building a startup, or planning a hackathon? I reply to every message.
            </p>

            <div className="mt-10">
              <p className="text-[11px] uppercase tracking-[0.18em] text-fog-500">Email</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="link-underline text-xl font-medium tracking-tight sm:text-2xl">{profile.email}</a>
                <button type="button" onClick={copyEmail} className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-fog-400 transition-colors hover:border-white/25 hover:text-white" aria-label="Copy email address">
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                </button>
                <span role="status" className="sr-only">{copied ? 'Email copied to clipboard' : ''}</span>
              </div>
            </div>

            <ul className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {links.filter((l) => l.label !== 'Email').map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-5">
                    <span className="flex items-center gap-4 text-lg">
                      <Icon className="h-5 w-5 text-fog-400 transition-colors group-hover:text-white" />
                      {label}
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-fog-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                </li>
              ))}
              <li>
                <a href={profile.resumeUrl} download="Diggaj-Sharma-Resume.pdf" className="group flex items-center justify-between py-5">
                  <span className="flex items-center gap-4 text-lg">
                    <Download className="h-5 w-5 text-fog-400 transition-colors group-hover:text-white" />
                    Download résumé
                  </span>
                  <span className="font-mono text-xs text-fog-500">PDF</span>
                </a>
              </li>
            </ul>
          </Reveal>

          {/* ── Form ─────────────────────────── */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="glass rounded-[28px] p-6 sm:p-10" aria-describedby="form-note">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" autoComplete="name" required />
                <Field label="Email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="mt-5">
                <Field label="What are you building?" name="message" textarea required />
              </div>
              {/* honeypot */}
              <input type="text" name="company_site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p id="form-note" className="max-w-xs text-xs leading-relaxed text-fog-500" role="status" aria-live="polite">
                  {status === 'sent' && <span className="text-emerald-300">Thanks — your message is on its way. I’ll be in touch soon.</span>}
                  {status === 'error' && <span className="text-rose-300">Something went wrong. Please email me directly instead.</span>}
                  {status === 'opened' && <span className="text-fog-200">Your email app should now be open with the message ready to send.</span>}
                  {(status === 'idle' || status === 'sending') &&
                    (profile.contactFormEndpoint ? 'Messages go straight to my inbox.' : 'Sends via your email app — nothing is stored on this site.')}
                </p>
                <Magnetic>
                  <button type="submit" disabled={status === 'sending'} className="btn btn-primary group disabled:opacity-60">
                    {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                    Send message
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', textarea, required, autoComplete }: { label: string; name: string; type?: string; textarea?: boolean; required?: boolean; autoComplete?: string }) {
  const cls =
    'peer w-full rounded-2xl border border-white/10 bg-ink-950/60 px-4 pb-3 pt-6 text-[15px] text-fog-50 placeholder-transparent outline-none transition-colors duration-300 focus:border-accent/70 focus:bg-ink-950/90';
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} required={required} rows={5} placeholder={label} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} required={required} autoComplete={autoComplete} placeholder={label} className={cls} />
      )}
      <span className="pointer-events-none absolute left-4 top-2 text-[11px] uppercase tracking-[0.14em] text-fog-500 transition-all duration-300 peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[15px] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-accent-soft">
        {label}
      </span>
    </label>
  );
}
