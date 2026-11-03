
export function AboutSection() {
  return (
    <section id="about" className="py-16 border-b border-line scroll-mt-16 grid md:grid-cols-[1fr_300px] gap-12">
      <div>
        <p className="eyebrow mb-2">About</p>
        <h2 className="text-2xl font-bold tracking-tight mb-5 text-ink">A bit about me</h2>
        <div className="space-y-4 text-muted-clr leading-relaxed">
          <p>
            I'm an Android developer in Noida. I like the part of engineering that happens before the feature:
            deciding where the logic should live, what has to stay native, and how I'll know it works.
          </p>
          <p>
            My own projects are where I practise the backend half, so I can talk to the server team in their
            language and build a whole product when I need to.
          </p>
          <p>
            Away from the keyboard I'm at the table tennis table most lunch breaks, and in the evenings
            usually halfway through an anime or a psychological thriller. Attack on Titan is still the one
            I measure the rest against. My family is in Mathura, so remote or NCR roles suit me best.
          </p>
        </div>
      </div>
      <div className="text-sm space-y-5">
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