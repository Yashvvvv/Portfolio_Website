import { ArrowRight } from 'lucide-react';
import { SiteShell, Resumes } from '@/components/site-shell';
import { MoreLink } from '@/components/bits';
import { EXPERIENCE, RECOGNITION, SKILLS } from '@/content';

export default function About() {
  return (
    <SiteShell current="/about">
      <section className="page-head f-id">
        <div className="wrap about-g">
          <div>
            <h1>Android developer who also builds the backend.</h1>
            <p>
              I like the part that happens before the feature: where the logic should live, what has to stay native, and how
              I'll know it works. My own projects are where I practise the backend half, so I can build a whole product when I
              need to.
            </p>
            <div className="links"><Resumes /></div>
          </div>
          <img className="face" src="/headshot.png" alt="Drawing of Yash Sharma" width={460} height={460} />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>Experience</h2>
          <div className="jobs">
            {EXPERIENCE.map((j) => (
              <article key={j.org}>
                <h3>{j.role}</h3>
                <p className="job-org">{j.org}, <time>{j.period}</time></p>
                {j.points && <ul className="points">{j.points.map((p) => <li key={p.slice(0, 40)}>{p}</li>)}</ul>}
                {j.slug && <MoreLink href={`/work/${j.slug}`}>Read the case study</MoreLink>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band f-tint">
        <div className="wrap split">
          <h2>What I use day to day</h2>
          <dl className="skills">
            {SKILLS.map((c) => (
              <div key={c.title}><dt>{c.title}</dt><dd>{c.skills.join(', ')}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>The rest of it</h2>
          <div className="trio">
            <div>
              <h3>Education</h3>
              <p>B.Tech, AI &amp; Machine Learning. Galgotias College of Engineering &amp; Technology, 2022–2026</p>
            </div>
            <div>
              <h3>Recognition</h3>
              <ul>{RECOGNITION.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div>
              <h3>Away from the keyboard</h3>
              <p>
                Table tennis most lunch breaks, then anime or a psychological thriller. Attack on Titan is still the one I
                measure the rest against.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band f-id">
        <div className="wrap ask">
          <h2>Hiring, or have something to build?</h2>
          <a className="btn btn-main" href="/#contact">Get in touch <ArrowRight size={17} className="arrow" aria-hidden /></a>
        </div>
      </section>
    </SiteShell>
  );
}
