function Chips({ items }: { items: string[] }) {
  return (
    <div className="mt-auto pt-2 flex flex-wrap gap-1.5">
      {items.map((c) => (
        <span key={c} className="chip">{c}</span>
      ))}
    </div>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="py-16 border-b border-line scroll-mt-16">
      <div className="mb-8">
        <p className="eyebrow mb-2">Experience</p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-ink">
            AppStorys <span className="text-muted-clr font-medium text-xl">(AppVersal Pvt. Ltd.)</span>
          </h2>
          <p className="text-sm text-muted-clr font-mono">Android Developer · Dec 2025 – present</p>
        </div>
        <p className="text-muted-clr mt-3 max-w-2xl leading-relaxed">
          An in-app engagement SDK: marketers design a story, survey or scratch card on a dashboard, and the
          SDK renders it natively inside the client's app with no app release.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <article className="card lift p-6 flex flex-col">
          <p className="eyebrow mb-3">Architecture</p>
          <h3 className="text-lg font-bold mb-2 text-ink">One Kotlin core, three SDKs</h3>
          <p className="text-sm text-muted-clr leading-relaxed mb-4">
            The Android, Flutter and React Native SDKs each re-implemented the same networking, models and
            campaign rules, and they drifted apart. I split the SDK's god object first, because a class that
            also draws pixels can't be shared, then moved the logic into a Kotlin Multiplatform core behind
            one facade.
          </p>
          <ul className="text-sm text-muted-clr space-y-1.5 mb-5">
            <li>· Retrofit → Ktor so networking runs in common code</li>
            <li>· Flutter MethodChannel + React Native bridges</li>
            <li>· ~30 alpha releases via JitPack</li>
          </ul>
          <Chips items={['KMP', 'Ktor', 'expect/actual', 'StateFlow']} />
        </article>

        <article className="card lift p-6 flex flex-col">
          <p className="eyebrow mb-3">Android UI</p>
          <h3 className="text-lg font-bold mb-2 text-ink">Campaigns that draw over any app</h3>
          <p className="text-sm text-muted-clr leading-relaxed mb-4">
            Compose overlay UI that renders on top of arbitrary host screens without owning their navigation:
            unidirectional state, lifecycle-safe side effects, recomposition-aware rendering.
          </p>
          <ul className="text-sm text-muted-clr space-y-1.5 mb-5">
            <li>· Shipped across ~15 campaign formats: stories, surveys, CSAT, modals, PIP video</li>
            <li>· Built the scratch-card and spin-the-wheel formats</li>
          </ul>
          <Chips items={['Compose', 'Material 3', 'Coroutines']} />
        </article>
      </div>

      {/* Smaller items: side tooling and public packages, one line each. */}
      <div className="mt-5 divide-y border-y border-line text-sm">
        <div className="py-3.5 grid md:grid-cols-[220px_1fr] gap-x-6 gap-y-1 items-baseline">
          <span className="font-medium text-ink">Campaign QA tool <span className="text-muted-clr font-normal">· side project</span></span>
          <span className="text-muted-clr leading-relaxed">
            A Node.js tool that checks each campaign from the dashboard to the rendered screen on all three
            SDKs, using Paparazzi screenshots and Maestro device flows. It caught two host-crashing bugs before
            release.
          </span>
        </div>
        <div className="py-3.5 grid md:grid-cols-[220px_1fr] gap-x-6 gap-y-1 items-baseline">
          <span className="font-medium text-ink">Published packages</span>
          <span className="text-muted-clr leading-relaxed">
            The Flutter SDK on{' '}
            <a
              href="https://pub.dev/packages/appstorys_flutter"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              pub.dev
            </a>{' '}
            and the React Native SDK on npm run on the shared core.
          </span>
        </div>
      </div>
    </section>
  );
}
