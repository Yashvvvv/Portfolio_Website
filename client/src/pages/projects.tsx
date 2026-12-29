import { SiteShell } from '@/components/site-shell';
import { SharedCore } from '@/components/shared-core';
import { SdkMap } from '@/components/sdk-map';
import { CaseLink, OutLink, Phone, SmallProjects } from '@/components/bits';
import { APPS, BACKENDS, SITE, caseBySlug } from '@/content';

const venuesync = caseBySlug('venuesync')!;
const pharmalens = caseBySlug('pharmalens')!;

export default function Projects() {
  return (
    <SiteShell current="/projects">
      <section className="page-head f-id">
        <div className="wrap">
          <h1>Projects</h1>
          <p>A collection of SDKs I develop at AppStorys, products I've built independently, and applications and backend systems from my earlier work.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap tiles">
          <article className="tile tile-wide f-tint">
            <div>
              <h2>Android and Flutter SDKs</h2>
              <p>My day job at AppStorys: campaign formats drawn inside other companies' apps, built in Kotlin and brought across to Flutter.</p>
              <div className="links"><CaseLink slug="appstorys-sdk" /></div>
            </div>
            <SdkMap />
          </article>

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
            <h2>One Kotlin core for three SDKs</h2>
            <p>A Kotlin Multiplatform core I designed and built for the AppStorys SDKs. ~30 alpha releases; client apps still run the separate SDKs.</p>
            <div className="links"><CaseLink slug="kmp-sdk" /></div>
            <SharedCore />
          </article>
        </div>
      </section>

      <section className="band f-tint">
        <div className="wrap split">
          <div>
            <h2>Android apps</h2>
            <p className="split-link"><OutLink href={SITE.github}>Everything on GitHub</OutLink></p>
          </div>
          <SmallProjects items={APPS} />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>Backends and web</h2>
          <SmallProjects items={BACKENDS} />
        </div>
      </section>
    </SiteShell>
  );
}
