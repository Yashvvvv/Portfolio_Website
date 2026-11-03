const CATEGORIES = [
  {
    title: 'Android & KMP',
    skills: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Kotlin Multiplatform', 'Coroutines & Flow', 'Hilt', 'Room', 'DataStore', 'ML Kit', 'Paparazzi', 'Maestro'],
  },
  {
    title: 'Backend',
    skills: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate', 'PostgreSQL', 'REST', 'OAuth2/OIDC & JWT', 'Flyway', 'Ktor'],
  },
  {
    title: 'Web',
    skills: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Testing & CI',
    skills: ['JUnit', 'Turbine', 'Testcontainers', 'GitHub Actions', 'Gradle'],
  },
  {
    title: 'Also',
    skills: ['Flutter / Dart', 'React Native', 'Docker', 'Cloudflare', 'Render', 'n8n'],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 border-b border-line scroll-mt-16">
      <p className="eyebrow mb-2">Skills</p>
      <h2 className="text-2xl font-bold tracking-tight mb-7 text-ink">What I use day to day</h2>
      <div className="grid md:grid-cols-2 gap-x-12 gap-y-5 text-sm">
        {CATEGORIES.map((cat, ci) => (
          <div key={cat.title} className="grid grid-cols-[130px_1fr] gap-4">
            <span className="font-semibold text-ink">{cat.title}</span>
            <span className="text-muted-clr">{cat.skills.join(', ')}</span>
          </div>
        ))}
      </div>
    </section>
  );
}