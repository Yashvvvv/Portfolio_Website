import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { SharedCore } from '@/components/shared-core';
import { RaceDemo } from '@/components/race-demo';
import { CASE_STUDIES, type CaseStudy, type Shot } from '@/content';
import NotFound from '@/pages/not-found';

/** Each project keeps the colour field it has on the home page. */
const FIELD: Record<string, string> = { venuesync: 'f-vs', pharmalens: 'f-ph', 'kmp-sdk': 'f-id', 'appstorys-sdk': 'f-id' };

function PhoneShot({ s }: { s: Shot }) {
  return (
    <figure className="phone">
      <img src={s.src} alt={s.alt} width={s.w} height={s.h} />
    </figure>
  );
}

function Shots({ cs }: { cs: CaseStudy }) {
  const [lead, ...rest] = cs.shots.filter((s) => !s.mobile);
  const phones = cs.shots.filter((s) => s.mobile).map((s) => <PhoneShot key={s.src} s={s} />);
  if (!lead) return phones.length ? <div className="cs-phones">{phones}</div> : null;
  return (
    <>
      <div className="cs-shots">
        <figure className="shot"><img src={lead.src} alt={lead.alt} width={lead.w} height={lead.h} /></figure>
        {phones[0]}
      </div>
      {phones.length > 1 && (
        <figure>
          <div className="cs-phones">{phones.slice(1)}</div>
          <figcaption>The Android app, running on an emulator with demo data.</figcaption>
        </figure>
      )}
      <div className="cs-more">
        {rest.map((s) => (
          <figure key={s.src} className="shot"><img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" /></figure>
        ))}
        {cs.slug === 'venuesync' && <VenueSyncVideo />}
      </div>
    </>
  );
}

function VenueSyncVideo() {
  return (
    <figure>
      <div className="shot">
        <video controls preload="none" playsInline poster="/work/venuesync-video.jpg" width={1920} height={1080} aria-label="VenueSync in 23 seconds">
          <source src="/work/venuesync-video.mp4" type="video/mp4" />
        </video>
      </div>
      <figcaption>
        VenueSync in 23 seconds. The web screens are real; the Android ticket is an illustration built from the app's demo data.
      </figcaption>
    </figure>
  );
}

function Header({ cs }: { cs: CaseStudy }) {
  return (
    <header className={`cs-head ${FIELD[cs.slug]}`}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/"><ArrowLeft size={16} aria-hidden /> Home</a>
          <span aria-hidden>/</span>
          <a href="/projects">Projects</a>
          <span aria-hidden>/</span>
          <span aria-current="page">{cs.name}</span>
        </nav>
        <h1>{cs.title}</h1>
        <p className="cs-meta">{cs.kind} · {cs.period}</p>
        <p className="cs-sum">{cs.summary}</p>
        {(cs.live || cs.github || cs.link) && (
          <div className="links">
            {cs.live && (
              <a className="btn btn-main" href={cs.live} target="_blank" rel="noopener noreferrer">
                Open the live app <ArrowUpRight size={17} aria-hidden />
              </a>
            )}
            {cs.link && (
              <a className="btn btn-line" href={cs.link.href} target="_blank" rel="noopener noreferrer">
                {cs.link.label} <ArrowUpRight size={17} aria-hidden />
              </a>
            )}
            {cs.github && (
              <a className={`btn ${cs.live ? 'btn-line' : 'btn-main'}`} href={cs.github} target="_blank" rel="noopener noreferrer">
                <Github size={17} aria-hidden /> Source on GitHub
              </a>
            )}
          </div>
        )}
        <dl className="cs-facts">
          {cs.facts.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
        <Shots cs={cs} />
      </div>
    </header>
  );
}

export default function CaseStudyPage({ slug }: { slug: string }) {
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return <NotFound />;
  const next = CASE_STUDIES[(CASE_STUDIES.indexOf(cs) + 1) % CASE_STUDIES.length];

  return (
    <SiteShell>
      <article>
        <Header cs={cs} />

        {cs.slug === 'kmp-sdk' && (
          <div className="band f-tint"><div className="wrap"><SharedCore /></div></div>
        )}

        <div className="wrap cs-body">
          {cs.sections.map((s) => (
            <section key={s.heading} className="split">
              <h2>{s.heading}</h2>
              <div className="cs-text">
                {s.body?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
                {s.points && <ul className="points">{s.points.map((p) => <li key={p.slice(0, 40)}>{p}</li>)}</ul>}
                {cs.slug === 'venuesync' && s.heading === 'Proving the lock matters' && <RaceDemo className="race-panel f-vs" />}
              </div>
            </section>
          ))}
        </div>

        <section className="band f-tint">
          <div className="wrap split">
            <h2>Decisions and trade-offs</h2>
            <div className="calls">
              {cs.decisions.map((d) => (
                <div key={d.title}><h3>{d.title}</h3><p>{d.body}</p></div>
              ))}
            </div>
          </div>
        </section>

        <div className="wrap cs-body">
          <section className="split">
            <h2>{FIELD[cs.slug] === 'f-id' ? 'A note on scope' : "What I'd do next"}</h2>
            <ul className="points">{cs.next.map((n) => <li key={n}>{n}</li>)}</ul>
          </section>
          <section className="split">
            <h2>Built with</h2>
            <div className="cs-text"><p>{cs.stack.join(', ')}</p></div>
          </section>
        </div>
      </article>

      <section className="band f-id">
        <div className="wrap cs-next">
          <div>
            <h2>Want something like this?</h2>
            <p>Start a project or talk about a role. I reply within 24 hours.</p>
            <div className="links">
              <a className="btn btn-main" href="/#contact">Get in touch <ArrowRight size={17} className="arrow" aria-hidden /></a>
            </div>
          </div>
          <div>
            <h2>{next.name}</h2>
            <p>{next.kind}</p>
            <div className="links">
              <a className="btn btn-line" href={`/work/${next.slug}`}>Next case study <ArrowRight size={17} className="arrow" aria-hidden /></a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
