
const EARLIER = [
  { title: 'GCET Connect', desc: 'College assistant: streaming Gemini chat and an MCQ generator', year: '2025' },
  { title: 'ReadSphere', desc: 'Android book companion on Firebase, with deliberate motion design', year: '2025' },
  { title: 'NexusNotes', desc: 'The same JWT notes API written twice: Kotlin/Spring and Python/FastAPI', year: '2025' },
  { title: 'SubtitlesGen', desc: 'Whisper-based subtitle generator', year: '2025' },
  { title: 'Hospital Management', desc: 'Spring Boot + JPA backend with JWT role-based access, React + TS frontend', year: '2023' },
  { title: 'Android practice apps', desc: 'Weather, voice assistant, blog reader', year: '2024–25' },
];

export function EarlierWorkSection() {
  return (
    <section className="py-16 border-b border-line">
      <p className="eyebrow mb-2">Earlier work</p>
      <h2 className="text-2xl font-bold tracking-tight mb-6 text-ink">Projects I learned on</h2>
      <div className="divide-y border-line border-y">
        {EARLIER.map((p, i) => (
          <div
            key={p.title}
            className="py-3.5 grid grid-cols-[1fr_auto] md:grid-cols-[220px_1fr_auto] items-baseline gap-x-6 gap-y-1 text-sm"
          >
            <span className="font-medium text-ink">{p.title}</span>
            <span className="text-muted-clr md:order-none order-3 col-span-2 md:col-span-1">{p.desc}</span>
            <span className="font-mono text-xs text-muted-clr">{p.year}</span>
          </div>
        ))}
      </div>
      <a href="https://github.com/Yashvvvv" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline text-sm inline-block mt-5">
        Everything else on GitHub →
      </a>
    </section>
  );
}