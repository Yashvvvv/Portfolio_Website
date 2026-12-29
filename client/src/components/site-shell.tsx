import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { SITE } from '@/content';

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

function NavLinks({ current }: { current?: string }) {
  const page = (href: string) => (current === href ? 'page' : undefined);
  return (
    <>
      <a href="/projects" aria-current={page('/projects')}>Projects</a>
      <a href="/about" aria-current={page('/about')}>About</a>
      <a href="/resume" aria-current={page('/resume')}>Resume</a>
    </>
  );
}

/** Wide screens show every link. Phones keep "Start a project" in view and put the links behind one menu button. */
function TopBar({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="bar f-id" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap bar-in">
        <a className="me" href="/" aria-label="Yash Sharma, home">
          <img src="/headshot.png" alt="" width={34} height={34} />
          <span>Yash Sharma</span>
        </a>
        <nav className="bar-nav" aria-label="Main"><NavLinks current={current} /></nav>
        <a className="btn btn-main" href="/#contact" onClick={() => setOpen(false)}>Start a project</a>
        <button type="button" className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? <X size={23} aria-hidden /> : <Menu size={23} aria-hidden />}
        </button>
      </div>
      {open && <nav className="wrap menu" aria-label="Menu"><NavLinks current={current} /></nav>}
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
          </div>
        </div>
      </footer>
    </>
  );
}
