export function ContactSection() {
  return (
    <section id="contact" className="py-16 scroll-mt-16">
      <div className="card p-8 md:p-10 grid md:grid-cols-[1fr_auto] gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-3 text-ink">Hiring for Android or full-stack?</h2>
          <p className="text-muted-clr">I reply within a day. Remote, or on-site in Delhi NCR.</p>
        </div>
        <div className="flex flex-col gap-2.5 text-sm md:min-w-[250px]">
          <a
            href="mailto:sharmayashh054@gmail.com"
            className="px-5 py-2.5 rounded bg-neutral-900 text-white text-center font-medium hover:bg-neutral-700 transition-colors"
          >
            sharmayashh054@gmail.com
          </a>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href="https://linkedin.com/in/yash-sharmagg"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded border border-line bg-white text-center text-ink hover:border-[var(--accent)] hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Yashvvvv"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded border border-line bg-white text-center text-ink hover:border-[var(--accent)] hover:text-accent transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
      <p className="text-sm text-muted-clr mt-6 text-center">
        Have a freelance Android or full-stack project?{' '}
        <a href="mailto:sharmayashh054@gmail.com" className="text-accent hover:underline">Write to me</a> as well.
      </p>
    </section>
  );
}
