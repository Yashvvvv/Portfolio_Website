
const QA_LAYERS = [
  { num: 'L0', text: 'Schema contract: published fields no model knows' },
  { num: 'L1', text: 'Dashboard config vs published JSON' },
  { num: 'L2', text: 'Published JSON vs what the SDK parsed' },
  { num: 'L3', text: 'Visual snapshots: Paparazzi, Flutter goldens, a headless renderer I built for RN' },
  { num: 'L4', text: 'Maestro flows on a real phone' },
  { num: 'L5', text: 'Tracking events accepted by the server' },
  { num: 'L6', text: 'Analytics round-trip, attributed to the run' },
  { num: 'L7', text: 'App survived the whole run' },
];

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
          <p className="text-sm text-muted-clr font-mono">Android Developer · Dec 2025 – present · Noida</p>
        </div>
        <p className="text-muted-clr mt-3 max-w-2xl leading-relaxed">
          An in-app engagement SDK: marketers design a story, survey or scratch card on a dashboard, and the
          SDK renders it natively inside the client's app with no app release.
        </p>
      </div>

      {/* Desktop: left column stacks KMP + Compose; the QA card spans the right two columns. */}
      <div className="grid md:grid-cols-3 gap-5">
        <article className="card lift p-6 flex flex-col md:col-start-1 md:row-start-1">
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

        <article
          className="card lift p-6 flex flex-col md:col-start-2 md:col-span-2 md:row-start-1 md:row-span-2"
        >
          <p className="eyebrow mb-3">Built solo</p>
          <h3 className="text-lg font-bold mb-2 text-ink">8-layer campaign QA pipeline</h3>
          <p className="text-sm text-muted-clr leading-relaxed mb-4">
            A campaign passes through many hands between the dashboard and a user's tap, and any step can
            silently drop a field or draw it wrong. I built one check for each step, on all three platforms.
          </p>
          <div className="mb-5 border-t border-line">
            {QA_LAYERS.map((layer) => (
              <div key={layer.num} className="layer-row border-b border-dashed border-line">
                <span className="font-mono text-accent">{layer.num}</span>
                <span className="text-ink">{layer.text}</span>
              </div>
            ))}
          </div>
          <blockquote className="text-sm text-ink border-l-2 pl-3 mb-4 italic" style={{ borderColor: 'var(--accent)' }}>
            "A check that couldn't look is a SKIP, never a PASS."
          </blockquote>
          <p className="text-sm text-muted-clr leading-relaxed mb-5">
            It caught host-crashing bugs before release, including back-press recursion and a Compose BOM
            incompatibility that broke apps on launch. It runs unattended every night and ends in a one-page
            report.
          </p>
          <Chips items={['Node.js', 'Paparazzi', 'Maestro', 'adb']} />
        </article>

        <article className="card lift p-6 flex flex-col md:col-start-1 md:row-start-2">
          <p className="eyebrow mb-3">Android UI</p>
          <h3 className="text-lg font-bold mb-2 text-ink">Campaigns that draw over any app</h3>
          <p className="text-sm text-muted-clr leading-relaxed mb-4">
            Compose overlay UI that renders on top of arbitrary host screens without owning their navigation:
            unidirectional state, lifecycle-safe side effects, recomposition-aware rendering.
          </p>
          <ul className="text-sm text-muted-clr space-y-1.5 mb-5">
            <li>· Built the scratch-card and spin-the-wheel formats</li>
            <li>· PIP video, stories, surveys, CSAT, modals</li>
          </ul>
          <Chips items={['Compose', 'Material 3', 'Coroutines']} />
        </article>

        <div
          className="card p-5 md:col-span-3 flex flex-col sm:flex-row sm:items-center gap-3 justify-between"
        >
          <p className="text-sm">
            <span className="font-semibold text-ink">Published publicly:</span>{' '}
            <span className="text-muted-clr">
              the Flutter SDK on pub.dev and the React Native SDK on npm run on the shared core.
            </span>
          </p>
          <a
            href="https://pub.dev/packages/appstorys_flutter"
            target="_blank"
            rel="noopener noreferrer"
            className="chip hover:text-accent self-start sm:self-auto"
          >
            appstorys_flutter ↗
          </a>
        </div>
      </div>
    </section>
  );
}
