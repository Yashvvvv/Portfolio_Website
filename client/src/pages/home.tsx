import { SiteShell, Resumes } from '@/components/site-shell';
import { SharedCore } from '@/components/shared-core';
import { RaceDemo } from '@/components/race-demo';
import { ContactForm } from '@/components/contact-form';
import { CaseLink, MoreLink, OutLink, Phone } from '@/components/bits';
import { SITE, PROCESS, TIMELINE, caseBySlug } from '@/content';

const venuesync = caseBySlug('venuesync')!;
const pharmalens = caseBySlug('pharmalens')!;

function Intro() {
  return (
    <section id="intro" className="hero f-id">
      <div className="wrap">
        <h1>I build Android apps and the backends behind them.</h1>
        <div className="hero-row">
          <div>
            <p>
              I'm Yash Sharma, an Android developer at AppStorys. Kotlin, Compose, Spring Boot.
            </p>
            <p>Open to full-time and freelance. Remote or Delhi NCR.</p>
          </div>
          <div className="hero-act">
            <Resumes />
          </div>
        </div>
        <div className="shelf">
          <figure className="shot">
            <img src="/work/venuesync-classic.webp" alt="VenueSync web app: event discovery" width={1440} height={900} />
          </figure>
          <Phone src="/work/medassist-dashboard.webp" alt="MedAssist staff app: pharmacy dashboard" eager />
          <Phone src="/work/venuesync-mobile.webp" alt="VenueSync website on a phone" w={780} h={1688} eager />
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
          <h2>One Kotlin core, three SDKs</h2>
          <p className="role">Android Developer at AppStorys, Dec 2025 to present</p>
          <p>
            Android, Flutter and React Native each had their own copy of the same logic. I moved it into one shared Kotlin core.
          </p>
          <div className="links"><CaseLink slug="kmp-sdk" /></div>
        </div>
        <SharedCore />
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
              Organizers publish, attendees buy, door staff scan QR codes. Live web app, native Android app, Spring Boot API.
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
    <section id="pharmalens" className="band ph-band f-ph">
      <div className="wrap ph-g">
        <div>
          <h2>PharmaLens <span className="tagline">Billing and stock software for pharmacies</span></h2>
          <p>
            The MedAssist Android app for shops and their customers, on one backend that keeps every shop's data separate.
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

function About() {
  return (
    <section id="about" className="band">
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
          <p className="rows-end"><MoreLink href="/projects">See all my projects</MoreLink></p>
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
      <About />
      <Contact />
    </SiteShell>
  );
}
