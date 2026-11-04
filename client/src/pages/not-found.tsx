import { SiteShell } from '@/components/site-shell';

export default function NotFound() {
  return (
    <SiteShell>
      <div className="py-28">
        <p className="font-mono text-sm text-accent mb-3">404</p>
        <h1 className="text-3xl font-bold mb-3 text-ink">This page doesn't exist.</h1>
        <p className="text-muted-clr mb-6">The link may be old. Everything I've built is one click away.</p>
        <a href="/" className="btn-primary">Back to the portfolio</a>
      </div>
    </SiteShell>
  );
}
