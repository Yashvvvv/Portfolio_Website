import { useState } from 'react';
import { ExternalLink, Github, ChevronDown } from 'lucide-react';

interface Project {
  title: string;
  tagline: string;
  github: string;
  live?: string;
  chips: string[];
  sections: { label: string; content: string }[];
  securityDetails?: string[];
}

const PROJECTS: Project[] = [
  {
    title: 'VenueSync',
    tagline: 'Event ticketing: organizers publish, attendees buy, door staff scan',
    github: 'https://github.com/Yashvvvv/VenueSync',
    live: 'https://venuesync.pages.dev/',
    chips: ['Spring Boot', 'PostgreSQL', 'React + TS', 'Kotlin / Compose', 'Auth0 OIDC', 'GitHub Actions'],
    sections: [
      {
        label: 'Problem',
        content:
          'Sell a fixed number of seats to many buyers at once without overselling, and keep tickets usable at a venue door with bad signal.',
      },
      {
        label: 'What I built',
        content:
          'Pessimistic locking on seat allocation, idempotent purchase via an Idempotency-Key, optimistic @Version on event edits, and an Android app with encrypted offline tickets and a QR scanner.',
      },
      {
        label: 'Proof',
        content:
          'A stress test with 200 buyers for 50 seats sold exactly 50 in 5 of 5 runs. With the lock removed it oversold in 4 of 5 runs, up to 58 tickets.',
      },
    ],
    securityDetails: [
      "Rate limiter keyed on spoofable X-Forwarded-For → keyed on Cloudflare's client IP, in a bounded map",
      'Bounded map that let new clients through once full → LRU eviction, with a failing test written first',
      'Guest-list search that leaked masked emails one character at a time → full-email match only',
      'Offline tickets readable by the next account on the phone → scoped to the signed-in user',
    ],
  },
  {
    title: 'PharmaLens / MedAssist',
    tagline: 'Multi-tenant pharmacy SaaS for Indian chemists, with a customer app on the same backend',
    github: 'https://github.com/Yashvvvv/MedAssist-FullStack',
    chips: ['Spring Boot 4', 'Hibernate @TenantId', 'Flyway', 'Testcontainers', 'Gemini', 'Kotlin / Compose'],
    sections: [
      {
        label: 'Problem',
        content:
          "Many pharmacies share one database, but one shop must never see another's stock, sales or customers. Stock has to sell first-expiry-first under concurrent billing.",
      },
      {
        label: 'What I built',
        content:
          'Shared-schema tenancy resolved from the JWT, FEFO batches with row locks, GST invoices, refresh-token families that revoke on reuse, and one Android binary that routes to a patient app or a staff POS by role.',
      },
      {
        label: 'Proof',
        content:
          '200 concurrent sales of 50 units sell exactly 50 and refuse 150, in CI. A Compose end-to-end test runs on an emulator against the real backend and Postgres.',
      },
    ],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <article
      className="card lift p-6 md:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="text-2xl font-bold text-ink">{project.title}</h3>
          <p className="text-muted-clr mt-0.5">{project.tagline}</p>
        </div>
        <div className="flex gap-4 text-sm font-medium">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline inline-flex items-center gap-1">
              Live site <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline inline-flex items-center gap-1">
            <Github className="w-3.5 h-3.5" /> GitHub
          </a>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.chips.map((c) => (
          <span key={c} className="chip">{c}</span>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6 text-sm">
        {project.sections.map((s) => (
          <div key={s.label}>
            <p className="font-semibold text-accent mb-1.5">{s.label}</p>
            <p className="text-muted-clr leading-relaxed">{s.content}</p>
          </div>
        ))}
      </div>

      {project.securityDetails && (
        <div className="mt-6 pt-5 border-t border-line text-sm">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="font-medium text-ink inline-flex items-center gap-2 hover:text-accent transition-colors"
          >
            Security fixes from my own audit
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          {open && (
            <ul className="text-muted-clr mt-3 space-y-1.5 leading-relaxed">
              {project.securityDetails.map((d) => (
                <li key={d}>· {d}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 border-b border-line scroll-mt-16">
      <p className="eyebrow mb-2">Featured projects</p>
      <h2 className="text-3xl font-bold tracking-tight mb-8 text-ink">Products I built end to end</h2>
      <div className="space-y-6">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
