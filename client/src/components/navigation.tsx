import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
];

const scrollTo = (href: string, close?: () => void) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  close?.();
};

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Active section = the last section whose top has passed a third of the way down the viewport.
  useEffect(() => {
    const ids = [...NAV_ITEMS.map((i) => i.href.slice(1)), 'contact'];
    const onScroll = () => {
      const line = window.innerHeight / 3;
      let current = '';
      for (const id of ids) {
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
  }, []);

  return (
    <nav
      className="sticky top-0 z-20 border-b border-line backdrop-blur"
      style={{ backgroundColor: 'rgba(251,250,248,0.9)' }}
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-bold tracking-tight text-ink hover:text-accent transition-colors"
          aria-label="Back to top"
        >
          Yash Sharma
        </button>

        <div className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-sm font-medium relative pb-0.5 transition-colors hover:text-ink"
                style={{ color: isActive ? 'var(--ink)' : 'var(--muted-text)' }}
                aria-current={isActive ? 'true' : undefined}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => scrollTo('#contact')}
          className="hidden md:inline-flex text-sm px-4 py-1.5 rounded bg-neutral-900 text-white font-medium hover:bg-neutral-700 transition-colors"
        >
          Contact
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-md text-ink"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-line overflow-hidden bg-card"
          >
            <div className="px-6 py-3 flex flex-col">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href, () => setOpen(false))}
                  className="text-left text-sm font-medium py-2.5"
                  style={{ color: active === item.href.slice(1) ? 'var(--accent)' : 'var(--ink)' }}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('#contact', () => setOpen(false))}
                className="mt-2 mb-1 text-sm font-semibold px-4 py-2.5 rounded text-white text-center bg-neutral-900"
              >
                Contact
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
