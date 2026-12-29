import { SiteShell } from '@/components/site-shell';
import { SdkMap } from '@/components/sdk-map';
import { RaceDemo } from '@/components/race-demo';
import { ContactForm } from '@/components/contact-form';
import { CaseLink, MoreLink, OutLink, Phone, SmallProjects } from '@/components/bits';
import { SITE, APPS, BACKENDS, CASE_STUDIES, MORE, PROCESS, TIMELINE, caseBySlug } from '@/content';

const venuesync = caseBySlug('venuesync')!;
const pharmalens = caseBySlug('pharmalens')!;

function Intro() {
  return (
    <section id="intro" className="hero f-id">
      <div className="wrap">
        <div className="hero-row">
          <h1>I build products. <span>From interface to infrastructure.</span></h1>
          <div className="hero-text">
            <p>
              I'm Yash Sharma, an Android and full-stack engineer specializing in mobile applications, SDK development, and
              backend systems.
            </p>
            <p>
              At AppStorys, I develop Kotlin and Flutter SDKs that power in-app experiences. Beyond my professional work, I
              independently design and build end-to-end products using Jetpack Compose, Spring Boot, and React.
            </p>
            <p><b>Available for full-time opportunities and freelance collaborations · Remote / Delhi NCR</b></p>
          </div>
        </div>
        <div className="shelf">
          <figure className="shot">
            <img src="/work/venuesync-classic.webp" alt="VenueSync web app: event discovery" width={1440} height={900} />
          </figure>
          <Phone src="/work/medassist-dashboard.webp" alt="MedAssist staff app: pharmacy dashboard" eager />
          <Phone src="/work/venuesync-mobile.webp" alt="VenueSync website on a phone" w={824} h={1830} eager />
          <Phone src="/work/medassist-explore.webp" alt="MedAssist customer app: explore" eager />
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="band f-tint">
      <div className="wrap work-g">
        <div>
          <h2>SDKs that run inside other companies' apps</h2>
          <p className="role">Android Developer at AppStorys, Dec 2025 to present</p>
          <p>
            A marketer designs a story, survey or scratch card on a dashboard, and the SDK draws it inside the client's app with
            no app release.
          </p>
          <div className="links">
            <CaseLink slug="appstorys-sdk" />
            <MoreLink href="/work/kmp-sdk">The shared core</MoreLink>
          </div>
        </div>
        <SdkMap />
      </div>
    </section>
  );
}

function VenueSync() {
  return (
    <section id="products" className="band f-vs">
      <div className="wrap">
        <div className="vs-g">
          <div>
            <h2>VenueSync <span className="tagline">Event ticketing that doesn't oversell</span></h2>
            <p>
              Organizers publish, attendees buy, door staff scan QR codes. Live web app, native Android app, Spring Boot API,
              and 66 test classes in CI on every PR.
            </p>
            <div className="links">
              <CaseLink slug="venuesync" />
              <OutLink href={venuesync.live}>Live app</OutLink>
              <OutLink href={venuesync.github}>Code</OutLink>
            </div>
          </div>
          <a className="shot" href="/work/venuesync" aria-label="VenueSync case study">
            <img src="/work/venuesync-event.webp" alt="VenueSync web app: an event page with ticket choice" width={1440} height={900} loading="lazy" />
          </a>
        </div>
        <RaceDemo className="race-below" />
      </div>
    </section>
  );
}

function PharmaLens() {
  return (
    <section id="pharmalens" className="band f-ph">
      <div className="wrap ph-g">
        <div>
          <h2>PharmaLens <span className="tagline">Billing and stock software for pharmacies</span></h2>
          <p>
            Billing, stock and GST invoices for Indian chemists, plus the MedAssist Android app for their customers. One Spring
            Boot backend keeps every shop's data separate.
          </p>
          <div className="links">
            <CaseLink slug="pharmalens" />
            <OutLink href={pharmalens.github}>Code</OutLink>
          </div>
        </div>
        <div className="fan">
          <Phone src="/work/medassist-dashboard.webp" alt="MedAssist staff app: pharmacy dashboard" />
          <Phone src="/work/medassist-bill.webp" alt="MedAssist staff app: new bill" />
          <Phone src="/work/medassist-pharmacy.webp" alt="MedAssist customer app: a pharmacy's page" />
        </div>
      </div>
    </section>
  );
}

function More() {
  const total = CASE_STUDIES.length + APPS.length + BACKENDS.length;
  return (
    <section id="more" className="band">
      <div className="wrap split">
        <div>
          <h2>More I've built</h2>
          <p className="split-link"><MoreLink href="/projects">{`See all ${total} projects`}</MoreLink></p>
        </div>
        <SmallProjects items={MORE} />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="band f-tint">
      <div className="wrap split">
        <div>
          <h2>Where I've been</h2>
          <p className="split-link"><MoreLink href="/about">More about me</MoreLink></p>
        </div>
        <div>
          <ul className="rows">
            {TIMELINE.map((t) => (
              <li key={t.title}><b>{t.title}</b><span>{t.role}</span><time>{t.period}</time></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="band f-id">
      <div className="wrap end-g">
        <div>
          <h2>Tell me what you're building, or who you're hiring for.</h2>
          <ol className="steps">
            {PROCESS.map((s) => (
              <li key={s.title}><b>{s.title}</b><span>{s.body}</span></li>
            ))}
          </ol>
          <p className="direct">
            <a className="lnk" href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <OutLink href={SITE.linkedin}>LinkedIn</OutLink>
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <SiteShell>
      <Intro />
      <Work />
      <VenueSync />
      <PharmaLens />
      <More />
      <About />
      <Contact />
    </SiteShell>
  );
}
