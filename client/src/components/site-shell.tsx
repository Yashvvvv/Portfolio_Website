import { FileText, Moon, Sun } from 'lucide-react';
import { SITE } from '@/content';

const NAV = [
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
];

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

function ThemeSwitch({ where }: { where: 'in-bar' | 'in-foot' }) {
  return (
    <button type="button" className={`icon-btn ${where}`} onClick={toggleTheme} aria-label="Switch between light and dark">
      <Moon size={19} className="i-moon" aria-hidden />
      <Sun size={19} className="i-sun" aria-hidden />
    </button>
  );
}

/** Everything here fits on a phone, so there is no hidden menu. The theme switch moves to the footer there. */
function TopBar({ current }: { current?: string }) {
  return (
    <header className="bar f-id">
      <div className="wrap bar-in">
        <a className="me" href="/" aria-label="Yash Sharma, home">
          <img src="/headshot.png" alt="" width={34} height={34} />
          <span>Yash Sharma</span>
        </a>
        <nav className="bar-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} aria-current={current === n.href ? 'page' : undefined}>{n.label}</a>
          ))}
        </nav>
        <ThemeSwitch where="in-bar" />
        <a className="btn btn-main" href="/#contact">Start a project</a>
      </div>
    </header>
  );
}

export function SiteShell({ children, current }: { children: React.ReactNode; current?: string }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <TopBar current={current} />
      <main id="main">{children}</main>
      <footer className="f-id">
        <div className="wrap foot">
          <span>© 2026 Yash Sharma · India</span>
          <div>
            <a href={SITE.github} className="lnk" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={SITE.linkedin} className="lnk" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`mailto:${SITE.email}`} className="lnk">Email</a>
            <ThemeSwitch where="in-foot" />
          </div>
        </div>
      </footer>
    </>
  );
}
