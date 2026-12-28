import { SiteShell } from '@/components/site-shell';

export default function NotFound() {
  return (
    <SiteShell>
      <section className="f-id">
        <div className="wrap lost">
          <h1>This page doesn't exist.</h1>
          <p>The link may be old. Everything I've built is one click away.</p>
          <div className="links"><a href="/" className="btn btn-main">Back to the portfolio</a></div>
        </div>
      </section>
    </SiteShell>
  );
}
