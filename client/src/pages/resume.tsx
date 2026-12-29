import { Download, FileText } from 'lucide-react';
import { SiteShell } from '@/components/site-shell';
import { SITE } from '@/content';

const RESUMES = [
  { title: 'Android', body: 'For mobile roles: Kotlin, Jetpack Compose, SDK work and the Android apps.', pdf: SITE.resumeAndroid, img: '/work/resume-android.webp' },
  { title: 'Full-stack', body: 'For backend and full-stack roles: Spring Boot, PostgreSQL and React, with the same SDK work.', pdf: SITE.resumeFullstack, img: '/work/resume-fullstack.webp' },
];

export default function Resume() {
  return (
    <SiteShell current="/resume">
      <section className="page-head f-id">
        <div className="wrap">
          <h1>Resume</h1>
          <p>Two versions of the same experience, one page each. Pick the one that fits the role.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap cv-g">
          {RESUMES.map((r) => (
            <article key={r.pdf}>
              <h2>{r.title}</h2>
              <p>{r.body}</p>
              <div className="links">
                <a className="btn btn-main" href={r.pdf} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${r.title} resume (PDF)`}>
                  <FileText size={16} aria-hidden /> Open PDF
                </a>
                <a className="btn btn-line" href={r.pdf} download aria-label={`Download the ${r.title} resume (PDF)`}>
                  <Download size={16} aria-hidden /> Download
                </a>
              </div>
              <a className="cv-page" href={r.pdf} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden>
                <img src={r.img} alt="" width={1100} height={1424} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
