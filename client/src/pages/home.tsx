import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { SiteShell, Resumes } from '@/components/site-shell';
import { SharedCore } from '@/components/shared-core';
import { RaceDemo } from '@/components/race-demo';
import { ContactForm } from '@/components/contact-form';
import { SITE, DECISIONS, PROCESS, SKILLS, EARLIER, caseBySlug } from '@/content';

const venuesync = caseBySlug('venuesync')!;
const pharmalens = caseBySlug('pharmalens')!;

function Phone({ src, alt, w = 330, h = 733, eager = false }: { src: string; alt: string; w?: number; h?: number; eager?: boolean }) {
  return (
    <figure className="phone">
      <img src={src} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} />
    </figure>
  );
}

function CaseLink({ slug }: { slug: string }) {
  return (
    <a className="btn btn-main" href={`/work/${slug}`}>
      Read the case study <ArrowRight size={17} className="arrow" aria-hidden />
    </a>
  );
}

function OutLink({ href, children }: { href?: string; children: string }) {
  return (
    <a className="lnk" href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

function Intro() {
  return (
    <section id="intro" className="hero f-id">
      <div className="wrap">
        <h1>I build Android apps and the backends behind them, then prove they hold up.</h1>
        <div className="hero-row">
          <div>
            <p>
              A year shipping a production SDK that runs inside other companies' apps. On my own time I built VenueSync, a live
              ticketing product.
            </p>
            <p>Open to full-time roles and freelance projects. Remote or Delhi NCR.</p>
          </div>
          <div className="hero-act">
            <a className="btn btn-main" href="#contact">Start a project <ArrowRight size={17} className="arrow" aria-hidden /></a>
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
      <div className="wrap">
        <div className="work-g">
          <div>
            <h2>One Kotlin core, three SDKs</h2>
            <p className="role">Android Developer at AppStorys (AppVersal Pvt. Ltd.), Dec 2025 to present</p>
            <p>
              Marketers design a story, survey or scratch card on a dashboard. The SDK renders it natively inside the client's
              app, with no app release.
            </p>
            <p>
              The Android, Flutter and React Native SDKs each re-implemented the same logic and drifted apart. I moved it into
              one Kotlin Multiplatform core behind one facade.
            </p>
            <div className="links"><CaseLink slug="kmp-sdk" /></div>
          </div>
          <SharedCore />
        </div>
        <div className="pair">
          <div>
            <h3>Campaigns that draw over any app</h3>
            <p>
              Compose UI that renders on top of any host screen without owning its navigation, across ~15 campaign formats. I
              built the scratch-card and spin-the-wheel ones.
            </p>
          </div>
          <div>
            <h3>Campaign QA tool</h3>
            <p>
              A Node.js side project that checks each campaign from the dashboard to the rendered screen on all three SDKs. It
              caught two host-crashing bugs before release.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function VenueSync() {
  return (
    <section id="products" className="band f-vs">
      <div className="wrap">
        <h2>VenueSync <span className="tagline">Event ticketing that doesn't oversell</span></h2>
        <div className="vs-g">
          <figure className="shot">
            <img src="/work/venuesync-event.webp" alt="VenueSync web app: an event page with ticket choice" width={1440} height={900} loading="lazy" />
          </figure>
          <div>
            <p>
              Organizers publish, attendees buy, door staff scan QR codes. Live web app, native Android app, Spring Boot API.
            </p>
            <h3>The hard part</h3>
            <p>
              Many buyers, a fixed number of seats, no overselling. And tickets that still open at a door with bad signal.
            </p>
            <h3>What I built</h3>
            <p>
              Row locks on seats, idempotent purchase, encrypted offline tickets and a QR scanner. 66 test classes run in CI on
              every PR.
            </p>
            <div className="links">
              <CaseLink slug="venuesync" />
              <OutLink href={venuesync.live}>Live app</OutLink>
              <OutLink href={venuesync.github}>Code</OutLink>
            </div>
          </div>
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
          <h2>PharmaLens <span className="tagline">Multi-tenant pharmacy software, with the MedAssist Android app</span></h2>
          <p>
            Billing and stock for Indian chemists plus an app for their customers, on one Spring Boot backend that keeps every
            shop's data separate.
          </p>
          <p className="strong">200 concurrent sales of 50 units sell exactly 50, in CI.</p>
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

/** On phones the list starts folded, so the page stays short. Wider screens always show it. */
function Earlier() {
  const [open, setOpen] = useState(false);
  return (
    <section className="band">
      <div className="wrap split">
        <div>
          <h2>Earlier projects I learned on</h2>
          <p className="mt-3"><OutLink href={SITE.github}>Everything else on GitHub</OutLink></p>
        </div>
        <div>
          <button type="button" className="btn btn-line rows-toggle" aria-expanded={open} aria-controls="earlier-list" onClick={() => setOpen((v) => !v)}>
            {open ? 'Hide earlier projects' : `Show ${EARLIER.length} earlier projects`}
          </button>
          <ul id="earlier-list" className={`rows${open ? ' is-open' : ''}`}>
            {EARLIER.map((p) => (
              <li key={p.title}><b>{p.title}</b><span>{p.desc}</span><time>{p.year}</time></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Decisions() {
  return (
    <section id="thinking" className="band f-tint">
      <div className="wrap split">
        <h2>Decisions I'd defend</h2>
        <div>
          {DECISIONS.map((d) => (
            <details key={d.title} className="decision">
              <summary><span>{d.title}</span><em>{d.tag}</em><Plus size={20} aria-hidden /></summary>
              <p>{d.body}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="band">
      <div className="wrap">
        <div className="split">
          <h2>What I use day to day</h2>
          <dl className="skills">
            {SKILLS.map((c) => (
              <div key={c.title}><dt>{c.title}</dt><dd>{c.skills.join(', ')}</dd></div>
            ))}
          </dl>
        </div>
        <div className="split">
          <h2>A bit about me</h2>
          <div className="duo">
            <div className="prose-text">
              <p>
                I'm an Android developer. I like the part that happens before the feature: where the logic should live, what has
                to stay native, and how I'll know it works.
              </p>
              <p>
                My own projects are where I practise the backend half, so I can build a whole product when I need to.
              </p>
              <p>
                Away from the keyboard: table tennis most lunch breaks, then anime or a psychological thriller. Attack on Titan is
                still the one I measure the rest against.
              </p>
            </div>
            <div className="facts">
              <h3>Education</h3>
              <p>B.Tech, AI &amp; Machine Learning. Galgotias College of Engineering &amp; Technology, 2022–2026</p>
              <h3>Recognition</h3>
              <ul>
                <li>Smart India Hackathon finalist</li>
                <li>Best Beginner Team, Hack This Fall 4.0</li>
                <li>App Dev Lead, GDG on Campus GCET</li>
                <li>500+ DSA problems solved</li>
              </ul>
            </div>
          </div>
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
    <SiteShell home>
      <Intro />
      <Work />
      <VenueSync />
      <PharmaLens />
      <Earlier />
      <Decisions />
      <About />
      <Contact />
    </SiteShell>
  );
}
