import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { RaceDemo } from '@/components/race-demo';
import { CASE_STUDIES, type CaseStudy } from '@/content';
import NotFound from '@/pages/not-found';

function Shots({ cs }: { cs: CaseStudy }) {
  if (!cs.shots.length) return null;
  const desktop = cs.shots.filter((s) => !s.mobile);
  const mobile = cs.shots.filter((s) => s.mobile);
  return (
    <div className="mt-10 grid md:grid-cols-[1fr_200px] gap-4 items-start">
      <div className="flex flex-col gap-4 min-w-0">
        {desktop.map((s, i) => (
          <figure key={s.src} className="frame">
            <span className="frame-bar" aria-hidden><i /><i /><i /></span>
            <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading={i === 0 ? 'eager' : 'lazy'} className="frame-img" />
          </figure>
        ))}
      </div>
      {mobile.map((s) => (
        <figure key={s.src} className="phone hidden md:block">
          <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" />
        </figure>
      ))}
    </div>
  );
}

function Video({ slug }: { slug: string }) {
  if (slug !== 'venuesync' || !HAS_VIDEO) return null;
  return (
    <figure className="mt-4">
      <div className="frame">
        <video controls preload="none" playsInline poster="/work/venuesync-video.jpg" width={1920} height={1080} className="w-full h-auto block" aria-label="VenueSync in 23 seconds">
          <source src="/work/venuesync-video.mp4" type="video/mp4" />
        </video>
      </div>
      <figcaption className="text-[13px] text-muted-clr mt-2">
        VenueSync in 23 seconds. The web screens are real; the Android ticket is an illustration built from the app's demo data.
      </figcaption>
    </figure>
  );
}
// Flipped on once the brag video exists in client/public/work/.
const HAS_VIDEO = true;

export default function CaseStudyPage({ slug }: { slug: string }) {
  const cs = CASE_STUDIES.find((c) => c.slug === slug);
  if (!cs) return <NotFound />;
  const idx = CASE_STUDIES.indexOf(cs);
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <SiteShell>
      <article className="pt-10 lg:pt-16 pb-14">
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted-clr flex items-center gap-2 [&>a]:py-1.5">
          <a href="/" className="link-quiet inline-flex items-center gap-1"><ArrowLeft className="w-3.5 h-3.5" /> Home</a>
          <span aria-hidden>/</span>
          <a href="/#products" className="link-quiet">Work</a>
          <span aria-hidden>/</span>
          <span className="text-ink">{cs.name}</span>
        </nav>

        <p className="font-mono text-[13px] text-accent mt-8">{cs.kind} · {cs.period}</p>
        <h1 className="mt-3 text-[32px] leading-[1.1] md:text-[44px] md:leading-[1.06] font-extrabold tracking-[-0.03em] text-ink max-w-[20ch]">
          {cs.title}
        </h1>
        <p className="mt-5 text-[17px] leading-relaxed text-muted-clr max-w-[62ch]">{cs.summary}</p>
        {(cs.live || cs.github) && (
          <div className="mt-6 flex flex-wrap gap-2">
            {cs.live && (
              <a href={cs.live} target="_blank" rel="noopener noreferrer" className="btn-primary">Open the live app <ArrowUpRight className="w-4 h-4 arrow" /></a>
            )}
            {cs.github && (
              <a href={cs.github} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Github className="w-4 h-4" /> Source on GitHub</a>
            )}
          </div>
        )}

        <dl className="mt-10 grid sm:grid-cols-2 gap-px bg-[var(--line)] border border-line rounded-xl overflow-hidden">
          {cs.facts.map((f) => (
            <div key={f.label} className="bg-white p-4">
              <dt className="eyebrow">{f.label}</dt>
              <dd className="text-[14.5px] text-ink mt-1.5 leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>

        <Shots cs={cs} />
        <Video slug={cs.slug} />

        <div className="mt-12 max-w-[68ch]">
          {cs.sections.map((s) => (
            <section key={s.heading} className="mb-10">
              <h2 className="text-[22px] font-bold tracking-tight text-ink mb-3">{s.heading}</h2>
              {s.body?.map((p) => (
                <p key={p.slice(0, 40)} className="text-[15.5px] text-[#4a4842] leading-[1.7] mb-3">{p}</p>
              ))}
              {s.points && (
                <ul className="prose-list">
                  {s.points.map((p) => <li key={p.slice(0, 40)}>{p}</li>)}
                </ul>
              )}
              {cs.slug === 'venuesync' && s.heading === 'Proving the lock matters' && <div className="mt-5"><RaceDemo /></div>}
            </section>
          ))}

          <section className="mb-10">
            <h2 className="text-[22px] font-bold tracking-tight text-ink mb-4">Decisions and trade-offs</h2>
            <div className="flex flex-col gap-3">
              {cs.decisions.map((d) => (
                <div key={d.title} className="card p-5">
                  <h3 className="text-[15.5px] font-semibold text-ink">{d.title}</h3>
                  <p className="text-[14.5px] text-muted-clr leading-relaxed mt-1.5">{d.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-[22px] font-bold tracking-tight text-ink mb-3">{cs.slug === 'kmp-sdk' ? 'A note on scope' : "What I'd do next"}</h2>
            <ul className="prose-list">{cs.next.map((n) => <li key={n}>{n}</li>)}</ul>
          </section>

          <div className="flex flex-wrap gap-1.5">
            {cs.stack.map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-4">
          <a href="/#contact" className="card card-link p-6">
            <p className="eyebrow mb-2">Want something like this?</p>
            <p className="text-[19px] font-bold text-ink">Start a project or talk about a role <ArrowRight className="w-4 h-4 inline arrow" /></p>
            <p className="text-[14px] text-muted-clr mt-2">I reply within 24 hours.</p>
          </a>
          <a href={`/work/${next.slug}`} className="card card-link p-6">
            <p className="eyebrow mb-2">Next case study</p>
            <p className="text-[19px] font-bold text-ink">{next.name} <ArrowRight className="w-4 h-4 inline arrow" /></p>
            <p className="text-[14px] text-muted-clr mt-2">{next.kind}</p>
          </a>
        </div>
      </article>
    </SiteShell>
  );
}
