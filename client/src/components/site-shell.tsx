import { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { SITE } from '@/content';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'products', label: 'Products' },
  { id: 'thinking', label: 'Decisions' },
  { id: 'about', label: 'About' },
];
const TRACKED = [...NAV.map((n) => n.id), 'contact'];

/** Active section = the last one whose top has passed a third of the viewport. Empty above the first. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => {
      const line = window.innerHeight / 3;
      let current = '';
      for (const id of TRACKED) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enabled]);
  return active;
}

/** The theme is set before first paint by the inline script in index.html. This flips it and saves the choice. */
function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage blocked: the choice still holds for this page.
  }
}

export function Resumes() {
  return (
    <>
      <a href={SITE.resumeAndroid} target="_blank" rel="noopener noreferrer" className="btn btn-line">
        <FileText size={16} aria-hidden /> Android resume
      </a>
      <a href={SITE.resumeFullstack} target="_blank" rel="noopener noreferrer" className="btn btn-line">
        <FileText size={16} aria-hidden /> Full-stack resume
      </a>
    </>
  );
}

function TopBar({ home }: { home: boolean }) {
  const active = useActiveSection(home);
  const [open, setOpen] = useState(false);
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);

  return (
    <header className="bar f-id">
      <div className="wrap bar-in">
        <a className="me" href="/" aria-label="Yash Sharma, home">
          <img src="/headshot.png" alt="" width={34} height={34} />
          <span>Yash Sharma</span>
        </a>
        <nav className="bar-nav" aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.id} href={to(n.id)} aria-current={active === n.id ? 'true' : undefined}>{n.label}</a>
          ))}
        </nav>
        <div className="bar-act">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Switch between light and dark">
            <Moon size={19} className="i-moon" aria-hidden />
            <Sun size={19} className="i-sun" aria-hidden />
          </button>
          <a className="btn btn-main" href={to('contact')}>Start a project</a>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <div className="wrap menu">
          <nav aria-label="Menu">
            {NAV.map((n) => (
              <a key={n.id} href={to(n.id)} onClick={() => setOpen(false)}>{n.label}</a>
            ))}
          </nav>
          <div className="menu-cv"><Resumes /></div>
        </div>
      )}
    </header>
  );
}

export function SiteShell({ children, home = false }: { children: React.ReactNode; home?: boolean }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <TopBar home={home} />
      <main id="main">{children}</main>
      <footer className="f-id">
        <div className="wrap foot">
          <span>© 2026 Yash Sharma · India</span>
          <div>
            <a href={SITE.github} className="lnk" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={SITE.linkedin} className="lnk" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`mailto:${SITE.email}`} className="lnk">Email</a>
          </div>
        </div>
      </footer>
    </>
  );
}
