import { SiteShell } from '@/components/site-shell';
import { SharedCore } from '@/components/shared-core';
import { CaseLink, OutLink, Phone } from '@/components/bits';
import { EARLIER, SITE, caseBySlug } from '@/content';

const venuesync = caseBySlug('venuesync')!;
const pharmalens = caseBySlug('pharmalens')!;

export default function Projects() {
  return (
    <SiteShell current="/projects">
      <section className="page-head f-id">
        <div className="wrap">
          <h1>Projects</h1>
          <p>Two products I built myself and one SDK I work on full time. Each has a write-up of what was hard and why I built it that way.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap tiles">
          <article className="tile tile-wide f-vs">
            <div>
              <h2>VenueSync</h2>
              <p>{venuesync.summary}</p>
              <div className="links">
                <CaseLink slug="venuesync" />
                <OutLink href={venuesync.live}>Live app</OutLink>
                <OutLink href={venuesync.github}>Code</OutLink>
              </div>
            </div>
            <a className="shot" href="/work/venuesync" aria-label="VenueSync case study">
              <img src="/work/venuesync-event.webp" alt="VenueSync web app: an event page with ticket choice" width={1440} height={900} />
            </a>
          </article>

          <article className="tile f-ph">
            <h2>PharmaLens</h2>
            <p>{pharmalens.summary}</p>
            <div className="links">
              <CaseLink slug="pharmalens" />
              <OutLink href={pharmalens.github}>Code</OutLink>
            </div>
            <div className="tile-phones">
              <Phone src="/work/medassist-dashboard.webp" alt="MedAssist staff app: pharmacy dashboard" />
              <Phone src="/work/medassist-explore.webp" alt="MedAssist customer app: explore" />
            </div>
          </article>

          <article className="tile f-tint">
            <h2>One Kotlin core, three SDKs</h2>
            <p>My work at AppStorys: moving three drifting SDKs onto one Kotlin Multiplatform core. Company code, so the write-up stays at architecture level.</p>
            <div className="links"><CaseLink slug="kmp-sdk" /></div>
            <SharedCore />
          </article>
        </div>
      </section>

      <section className="band f-tint">
        <div className="wrap split">
          <div>
            <h2>Earlier projects I learned on</h2>
            <p className="split-link"><OutLink href={SITE.github}>Everything on GitHub</OutLink></p>
          </div>
          <ul className="rows">
            {EARLIER.map((p) => (
              <li key={p.title}>
                {p.href ? <OutLink href={p.href}>{p.title}</OutLink> : <b>{p.title}</b>}
                <span>{p.desc}</span>
                <time>{p.year}</time>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
