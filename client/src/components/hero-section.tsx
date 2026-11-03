import { Download } from 'lucide-react';

export function HeroSection() {
  return (
    <header
      id="top"
      className="pt-14 md:pt-16 pb-12 border-b border-line flex flex-col-reverse md:flex-row md:items-start md:justify-between gap-8 md:gap-10"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-sm text-accent mb-4">Android Developer · AppStorys, Noida</p>
        <h1 className="text-[34px] leading-[1.1] md:text-[52px] md:leading-[1.08] font-extrabold tracking-tight mb-6 text-ink">
          I re-architect systems that have started to drift, then prove the fix with a test.
        </h1>
        <p className="text-muted-clr text-[17px] leading-relaxed mb-7 max-w-[52ch]">
          Nearly a year shipping Jetpack Compose features in a production engagement SDK that runs inside
          other companies' apps. I moved its logic into one Kotlin Multiplatform core for Android, Flutter
          and React Native, and built the pipeline that checks every campaign end to end.
        </p>
        <div className="flex flex-wrap gap-3 mb-6">
          <a
            href="/Yash-Sharma-Android-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded bg-neutral-900 text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-neutral-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Android resume
          </a>
          <a
            href="/Yash-Sharma-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded border border-line text-sm font-medium bg-white text-ink inline-flex items-center gap-2 hover:border-[var(--accent)] hover:text-accent transition-colors"
          >
            <Download className="w-4 h-4" />
            Full-stack resume
          </a>
        </div>
        <p className="text-sm text-muted-clr flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          Open to full-time Android / full-stack roles · Remote or Delhi NCR
        </p>
      </div>
      <div className="shrink-0">
        <div className="w-28 h-28 md:w-40 md:h-40 rounded-full border border-line bg-white overflow-hidden">
          <img
            src="/headshot.png"
            alt="Yash Sharma"
            width={160}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
