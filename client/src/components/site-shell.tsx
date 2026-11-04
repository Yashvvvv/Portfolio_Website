import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, Menu, X, ArrowRight, FileText } from 'lucide-react';
import { SITE } from '@/content';

export type NavItem = { id: string; label: string };

export const HOME_NAV: NavItem[] = [
  { id: 'intro', label: 'Intro' },
  { id: 'work', label: 'Work' },
  { id: 'products', label: 'Products' },
  { id: 'thinking', label: 'How I think' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/** Active section = the last one whose top has passed a third of the viewport. */
function useActiveSection(ids: string[], enabled: boolean) {
  const [active, setActive] = useState(ids[0] ?? '');
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const line = window.innerHeight / 3;
      let current = ids[0] ?? '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enabled, ids.join(',')]);
  return active;
}

function Socials({ className = '' }: { className?: string }) {
  const items = [
    { href: SITE.github, label: 'GitHub', Icon: Github },
    { href: SITE.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: `mailto:${SITE.email}`, label: 'Email', Icon: Mail },
  ];
  return (
    <div className={`flex gap-1 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          className="p-2 rounded-md text-muted-clr hover:text-ink hover:bg-[var(--muted-bg)] transition-colors"
        >
          <Icon className="w-[18px] h-[18px]" />
        </a>
      ))}
    </div>
  );
}

export function Status({ compact = false }: { compact?: boolean }) {
  return (
    <p className="text-[13px] text-muted-clr flex items-start gap-2 leading-snug">
      <span className="live-dot mt-[5px]" aria-hidden />
      {compact ? 'Open to roles and projects · replies within 24 h' : 'Open to full-time roles and freelance projects · Remote or Delhi NCR · Replies within 24 h'}
    </p>
  );
}

function Sidebar({ nav, active, home }: { nav: NavItem[]; active: string; home: boolean }) {
  return (
    <aside className="hidden lg:flex flex-col sticky top-0 h-screen py-12 pr-10 border-r border-line">
      <a href="/" className="block w-fit" aria-label="Yash Sharma, home">
        <img src="/headshot.png" alt="Yash Sharma" width={72} height={72} className="w-[72px] h-[72px] rounded-2xl object-cover border border-line bg-white" />
      </a>
      <p className="mt-5 text-[30px] leading-[1.05] font-extrabold tracking-tight text-ink">Yash Sharma</p>
      <p className="mt-1.5 font-mono text-[13px] text-accent">{SITE.role}</p>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-clr max-w-[30ch]">
        Android Developer at AppStorys. Kotlin, Compose, Kotlin Multiplatform, Spring Boot, React.
      </p>

      <nav className="mt-9 flex flex-col gap-2.5" aria-label="Sections">
        {nav.map((item) => {
          const on = home && active === item.id;
          return (
            <a
              key={item.id}
              href={home ? `#${item.id}` : `/#${item.id}`}
              className={`side-link ${on ? 'is-active' : ''}`}
              aria-current={on ? 'true' : undefined}
            >
              <span className="side-line" aria-hidden />
              {item.label}
            </a>
          );
        })}
      </nav>

      <div className="mt-auto pt-8 flex flex-col gap-2.5">
        <a href={home ? '#contact' : '/#contact'} className="btn-primary justify-center">
          Start a project <ArrowRight className="w-4 h-4 arrow" />
        </a>
        <div className="grid grid-cols-2 gap-2">
          <a href={SITE.resumeAndroid} target="_blank" rel="noopener noreferrer" className="btn-ghost justify-center text-[13px]">
            <FileText className="w-3.5 h-3.5" /> Android CV
          </a>
          <a href={SITE.resumeFullstack} target="_blank" rel="noopener noreferrer" className="btn-ghost justify-center text-[13px]">
            <FileText className="w-3.5 h-3.5" /> Full-stack CV
          </a>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <Status compact />
        </div>
        <Socials className="-ml-2" />
      </div>
    </aside>
  );
}

function MobileBar({ nav, home }: { nav: NavItem[]; home: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="lg:hidden sticky top-0 z-30 border-b border-line bg-[rgba(251,250,248,0.92)] backdrop-blur">
      <div className="px-5 h-14 flex items-center justify-between gap-3">
        <a href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-ink">
          <img src="/headshot.png" alt="" width={28} height={28} className="w-7 h-7 rounded-lg object-cover border border-line" />
          Yash Sharma
        </a>
        <div className="flex items-center gap-1">
          <a href={home ? '#contact' : '/#contact'} className="btn-primary !py-1.5 !px-3 text-[13px]">Start a project</a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="p-2 rounded-md text-ink"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="px-5 pb-4 pt-1 border-t border-line flex flex-col" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.id} href={home ? `#${item.id}` : `/#${item.id}`} onClick={() => setOpen(false)} className="py-2.5 text-[15px] font-medium text-ink">
              {item.label}
            </a>
          ))}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <a href={SITE.resumeAndroid} className="btn-ghost justify-center text-[13px]">Android CV</a>
            <a href={SITE.resumeFullstack} className="btn-ghost justify-center text-[13px]">Full-stack CV</a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteShell({ children, home = false }: { children: React.ReactNode; home?: boolean }) {
  const active = useActiveSection(HOME_NAV.map((n) => n.id), home);
  return (
    <div className="min-h-screen bg-paper">
      <MobileBar nav={HOME_NAV} home={home} />
      <div className="max-w-[1180px] mx-auto lg:grid lg:grid-cols-[300px_1fr] lg:gap-14 px-5 sm:px-8">
        <Sidebar nav={HOME_NAV} active={active} home={home} />
        <div className="min-w-0">
          <main id="main">{children}</main>
          <footer className="border-t border-line py-8 mt-4 text-[13px] text-muted-clr flex flex-wrap justify-between gap-3">
            <span>© 2026 Yash Sharma · India</span>
            <span className="flex gap-4">
              <a href={SITE.github} className="link-quiet" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={SITE.linkedin} className="link-quiet" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={`mailto:${SITE.email}`} className="link-quiet">Email</a>
            </span>
          </footer>
        </div>
      </div>
    </div>
  );
}
