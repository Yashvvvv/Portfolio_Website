import { ArrowRight, ArrowUpRight, FileText, Mail, Github, Linkedin } from 'lucide-react';
import { SiteShell, Status } from '@/components/site-shell';
import { RaceDemo } from '@/components/race-demo';
import { ContactForm } from '@/components/contact-form';
import { SITE, PROOF, DECISIONS, PROCESS, SKILLS, EARLIER } from '@/content';

function SectionHead({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  return (
    <div className="mb-7">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <h2 id={id} className="text-[26px] md:text-[30px] leading-tight font-bold tracking-tight text-ink">{title}</h2>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((c) => (
        <span key={c} className="chip">{c}</span>
      ))}
    </div>
  );
}

function Intro() {
  return (
    <section id="intro" className="pt-7 lg:pt-16 pb-12 border-b border-line scroll-mt-20">
      <p className="font-mono text-[13px] text-accent">{SITE.role} · Android Developer at AppStorys</p>
      <h1 className="mt-3 text-[30px] leading-[1.1] sm:text-[38px] md:text-[48px] md:leading-[1.05] font-extrabold tracking-[-0.03em] text-ink max-w-[18ch]">
        I build Android apps <span className="text-accent">and the backends behind them</span>, then prove they hold up.
      </h1>
      <p className="mt-4 text-[16px] md:text-[17px] leading-relaxed text-muted-clr max-w-[58ch]">
        Nearly a year shipping a production SDK that runs inside other companies' apps. On my own time I build
        whole products: VenueSync is live with a web app, an Android app and a Spring Boot API.
      </p>

      <div className="mt-6 md:mt-8 grid sm:grid-cols-2 gap-3 max-w-[660px]">
        <div className="path">
          <p className="path-kicker">Hiring for a role?</p>
          <p className="path-title">Read my resume</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={SITE.resumeAndroid} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-1.5 text-[13px]">
              <FileText className="w-3.5 h-3.5" /> Android
            </a>
            <a href={SITE.resumeFullstack} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-1.5 text-[13px]">
              <FileText className="w-3.5 h-3.5" /> Full-stack
            </a>
          </div>
        </div>
        <a href="#contact" className="path path-link">
          <p className="path-kicker">Have something to build?</p>
          <p className="path-title">Start a project <ArrowRight className="w-4 h-4 inline arrow" /></p>
          <p className="mt-3 text-[13px] text-muted-clr">Android apps, Spring Boot APIs, React front ends. Reply within 24 h.</p>
        </a>
      </div>
      <div className="mt-6"><Status /></div>

      <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-7 pt-8 border-t border-line">
        {PROOF.map((p) => (
          <div key={p.value}>
            <dt className="sr-only">{p.label}</dt>
            <dd className="font-mono text-[28px] font-bold text-accent leading-none">{p.value}</dd>
            <dd className="text-[13px] text-muted-clr mt-2 leading-snug">{p.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="py-14 border-b border-line scroll-mt-20">
      <SectionHead eyebrow="Experience" title="AppStorys (AppVersal Pvt. Ltd.)" />
      <p className="-mt-4 mb-6 font-mono text-[13px] text-muted-clr">Android Developer · Dec 2025 – present</p>
      <p className="text-muted-clr leading-relaxed max-w-[62ch] mb-7">
        An in-app engagement SDK: marketers design a story, survey or scratch card on a dashboard, and the SDK
        renders it natively inside the client's app with no app release.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        <a href="/work/kmp-sdk" className="card card-link p-6 flex flex-col">
          <p className="eyebrow mb-3">Architecture</p>
          <h3 className="text-[19px] font-bold text-ink mb-2">One Kotlin core, three SDKs</h3>
          <p className="text-[14px] text-muted-clr leading-relaxed mb-4">
            The Android, Flutter and React Native SDKs each re-implemented the same networking, models and campaign
            rules, and drifted apart. I split the SDK's god object first, because a class that also draws pixels
            can't be shared, then moved the logic into a Kotlin Multiplatform core behind one facade.
          </p>
          <div className="mt-auto flex items-end justify-between gap-3">
            <Chips items={['KMP', 'Ktor', 'expect/actual', 'StateFlow']} />
            <span className="read-more">Case study <ArrowRight className="w-3.5 h-3.5 arrow" /></span>
          </div>
        </a>
        <div className="card p-6 flex flex-col">
          <p className="eyebrow mb-3">Android UI</p>
          <h3 className="text-[19px] font-bold text-ink mb-2">Campaigns that draw over any app</h3>
          <p className="text-[14px] text-muted-clr leading-relaxed mb-4">
            Compose overlay UI that renders on top of arbitrary host screens without owning their navigation:
            unidirectional state, lifecycle-safe side effects, recomposition-aware rendering.
          </p>
          <ul className="text-[14px] text-muted-clr space-y-1.5 mb-5">
            <li>· Shipped across ~15 campaign formats: stories, surveys, CSAT, modals, PIP video</li>
            <li>· Built the scratch-card and spin-the-wheel formats</li>
          </ul>
          <div className="mt-auto"><Chips items={['Compose', 'Material 3', 'Coroutines']} /></div>
        </div>
      </div>
      <div className="mt-4 border-t border-line pt-4 grid md:grid-cols-[200px_1fr] gap-x-6 gap-y-1 text-[14px]">
        <span className="font-medium text-ink">Campaign QA tool <span className="text-muted-clr font-normal">· side project</span></span>
        <span className="text-muted-clr leading-relaxed">
          A Node.js tool that checks each campaign from the dashboard to the rendered screen on all three SDKs, using
          Paparazzi screenshots and Maestro device flows. It caught two host-crashing bugs before release.
        </span>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="py-14 border-b border-line scroll-mt-20">
      <SectionHead eyebrow="Products I built end to end" title="Things I designed, built and shipped myself" />

      <article className="card p-5 md:p-6">
        <div className="grid xl:grid-cols-[1.1fr_1fr] gap-7">
          <div className="min-w-0">
            <a href="/work/venuesync" className="frame block" aria-label="VenueSync case study">
              <span className="frame-bar" aria-hidden><i /><i /><i /></span>
              <img src="/work/venuesync-classic.webp" alt="VenueSync web app: event discovery" width={1440} height={900} loading="lazy" className="frame-img" />
            </a>
            <RaceDemo />
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[24px] font-bold text-ink">VenueSync</h3>
              <span className="flex gap-4 text-[13.5px]">
                <a href="https://venuesync.pages.dev/" target="_blank" rel="noopener noreferrer" className="link-accent py-1">Live <ArrowUpRight className="w-3.5 h-3.5" /></a>
                <a href="https://github.com/Yashvvvv/VenueSync" target="_blank" rel="noopener noreferrer" className="link-accent py-1">Code <ArrowUpRight className="w-3.5 h-3.5" /></a>
              </span>
            </div>
            <p className="text-[14.5px] text-muted-clr mt-1 leading-relaxed">
              Event ticketing: organizers publish, attendees buy, door staff scan QR codes. Live web app, native
              Android app, Spring Boot API.
            </p>
            <p className="label-accent mt-5">The hard part</p>
            <p className="text-[14px] text-muted-clr leading-relaxed mt-1">
              Selling a fixed number of seats to many buyers at once without overselling, and keeping tickets usable at a
              door with bad signal.
            </p>
            <p className="label-accent mt-4">What I built</p>
            <p className="text-[14px] text-muted-clr leading-relaxed mt-1">
              Pessimistic locking on seats, idempotent purchase, optimistic <code className="text-[12.5px]">@Version</code> on
              edits, and an Android app with encrypted offline tickets and a QR scanner.
            </p>
            <div className="mt-5"><Chips items={['Spring Boot', 'PostgreSQL', 'React + TS', 'Compose', 'Auth0']} /></div>
            <a href="/work/venuesync" className="btn-ghost mt-6">Read the case study <ArrowRight className="w-4 h-4 arrow" /></a>
          </div>
        </div>
      </article>

      <a href="/work/pharmalens" className="card card-link p-5 md:p-6 mt-4 grid md:grid-cols-[1fr_auto] gap-5 items-end">
        <div>
          <p className="eyebrow mb-2">Multi-tenant SaaS · Android</p>
          <h3 className="text-[21px] font-bold text-ink">PharmaLens / MedAssist</h3>
          <p className="text-[14px] text-muted-clr leading-relaxed mt-1.5 max-w-[60ch]">
            Pharmacy software for Indian chemists plus a customer app, on one Spring Boot backend. Tenancy resolved from
            the JWT, first-expiry-first stock under row locks, GST invoices. 200 concurrent sales of 50 units sell exactly
            50, in CI.
          </p>
          <div className="mt-4"><Chips items={['Spring Boot 4', 'Hibernate @TenantId', 'Testcontainers', 'Compose']} /></div>
        </div>
        <span className="read-more">Case study <ArrowRight className="w-3.5 h-3.5 arrow" /></span>
      </a>

      <div className="mt-12">
        <p className="eyebrow mb-4">Earlier projects I learned on</p>
        <div className="divide-y divide-[var(--line)] border-y border-line">
          {EARLIER.map((p) => (
            <div key={p.title} className="py-3 grid grid-cols-[1fr_auto] md:grid-cols-[190px_1fr_auto] items-baseline gap-x-6 gap-y-1 text-[14px]">
              <span className="font-medium text-ink">{p.title}</span>
              <span className="text-muted-clr order-3 md:order-none col-span-2 md:col-span-1">{p.desc}</span>
              <span className="font-mono text-xs text-muted-clr">{p.year}</span>
            </div>
          ))}
        </div>
        <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="link-accent text-[14px] mt-3 py-1.5">
          <Github className="w-4 h-4" /> Everything else on GitHub
        </a>
      </div>
    </section>
  );
}

function Thinking() {
  return (
    <section id="thinking" className="py-14 border-b border-line scroll-mt-20">
      <SectionHead eyebrow="Decisions I'd defend" title="How I think, in three calls I made" />
      <div className="grid md:grid-cols-3 gap-3">
        {DECISIONS.map((d) => (
          <details key={d.title} className="decision card">
            <summary>
              <span className="text-[15px] font-semibold leading-snug text-ink">{d.title}</span>
              <span className="decision-meta">{d.tag} · <span className="when-closed">read why</span><span className="when-open">close</span></span>
            </summary>
            <p className="text-[14px] text-muted-clr leading-relaxed mt-3">{d.body}</p>
          </details>
        ))}
      </div>

      <div className="mt-14">
        <p className="eyebrow mb-2">Skills</p>
        <h3 className="text-[20px] font-bold text-ink mb-5">What I use day to day</h3>
        <div className="grid md:grid-cols-2 gap-x-10 gap-y-4 text-[14px]">
          {SKILLS.map((c) => (
            <div key={c.title} className="grid grid-cols-[120px_1fr] gap-4">
              <span className="font-semibold text-ink">{c.title}</span>
              <span className="text-muted-clr">{c.skills.join(', ')}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-14 border-b border-line scroll-mt-20 grid md:grid-cols-[1fr_260px] gap-10">
      <div>
        <SectionHead eyebrow="About" title="A bit about me" />
        <div className="space-y-4 text-muted-clr leading-relaxed text-[15.5px] max-w-[60ch]">
          <p>
            I'm an Android developer. I like the part of engineering that happens before the feature: deciding where the
            logic should live, what has to stay native, and how I'll know it works.
          </p>
          <p>
            My own projects are where I practise the backend half, so I can talk to the server team in their language and
            build a whole product when I need to.
          </p>
          <p>
            Away from the keyboard I'm at the table tennis table most lunch breaks, and in the evenings usually halfway
            through an anime or a psychological thriller. Attack on Titan is still the one I measure the rest against.
          </p>
        </div>
      </div>
      <div className="text-[14px] space-y-6 md:pt-14">
        <div>
          <p className="eyebrow mb-1.5">Education</p>
          <p className="font-medium text-ink">B.Tech, AI & Machine Learning</p>
          <p className="text-muted-clr">Galgotias College of Engineering & Technology · 2022–2026</p>
        </div>
        <div>
          <p className="eyebrow mb-1.5">Recognition</p>
          <ul className="text-muted-clr space-y-1">
            <li>Smart India Hackathon finalist</li>
            <li>Best Beginner Team, Hack This Fall 4.0</li>
            <li>App Dev Lead, GDG on Campus GCET</li>
            <li>500+ DSA problems solved</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-14 scroll-mt-20">
      <SectionHead eyebrow="Working with me" title="What happens after you write" />
      <ol className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-14">
        {PROCESS.map((s, i) => (
          <li key={s.title} className="step">
            <span className="font-mono text-[12px] text-accent">0{i + 1}</span>
            <p className="font-semibold text-ink text-[15px] mt-1.5">{s.title}</p>
            <p className="text-[14px] text-muted-clr leading-relaxed mt-1">{s.body}</p>
          </li>
        ))}
      </ol>

      <div className="grid xl:grid-cols-[0.9fr_1.1fr] gap-8">
        <div>
          <p className="eyebrow mb-2">Contact</p>
          <h2 className="text-[28px] md:text-[32px] leading-tight font-bold tracking-tight text-ink">
            Tell me what you're building, or who you're hiring for.
          </h2>
          <p className="text-muted-clr leading-relaxed mt-4 max-w-[46ch]">
            A short message is enough. I'll reply within a day with questions or a next step.
          </p>
          <div className="mt-6 flex flex-col gap-2 max-w-[420px]">
            <a href={`mailto:${SITE.email}`} className="direct">
              <span className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-accent" /> Email</span>
              <span className="font-mono text-[12.5px] text-muted-clr">{SITE.email}</span>
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="direct">
              <span className="flex items-center gap-2.5"><Linkedin className="w-4 h-4 text-[#0a66c2]" /> LinkedIn</span>
              <span className="font-mono text-[12.5px] text-muted-clr">yash-sharmagg <ArrowUpRight className="w-3.5 h-3.5 inline arrow" /></span>
            </a>
          </div>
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
      <Products />
      <Thinking />
      <About />
      <Contact />
    </SiteShell>
  );
}
