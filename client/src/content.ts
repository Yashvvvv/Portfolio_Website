// All site copy lives here. Every number must trace to a test, commit or repo count
// (see the vault's project notes). Never reuse the old unsourced claims
// ("100+ concurrent", "95%", "sub-100ms", "99.9% uptime").

export const SITE = {
  url: 'https://yashsharma054.dev',
  name: 'Yash Sharma',
  role: 'Android & full-stack engineer',
  email: 'sharmayashh054@gmail.com',
  github: 'https://github.com/Yashvvvv',
  linkedin: 'https://linkedin.com/in/yash-sharmagg',
  resumeAndroid: '/Yash-Sharma-Android-Resume.pdf',
  resumeFullstack: '/Yash-Sharma-Resume.pdf',
  // Web3Forms access key (public by design). It delivers to the inbox that created it.
  web3formsKey: 'a23f2cb5-f274-44ea-b89b-7757618d7f3b',
};

export const PROCESS = [
  { title: 'You describe it', body: 'I reply within 24 hours.' },
  { title: 'Scope in writing', body: "What I'll build, what I won't, the timeline and a fixed quote." },
  { title: 'Weekly demos', body: 'You see working software every week, not a status update.' },
  { title: 'You own it', body: 'Code in your GitHub and accounts in your name from day one.' },
];

export const SKILLS = [
  { title: 'Android & KMP', skills: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Kotlin Multiplatform', 'Coroutines & Flow', 'Hilt', 'Room', 'DataStore', 'ML Kit', 'Paparazzi', 'Maestro'] },
  { title: 'Backend', skills: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate', 'PostgreSQL', 'REST', 'OAuth2/OIDC & JWT', 'Flyway', 'Ktor'] },
  { title: 'Web', skills: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] },
  { title: 'Testing & CI', skills: ['JUnit', 'Turbine', 'Testcontainers', 'GitHub Actions', 'Gradle'] },
  { title: 'Also', skills: ['Flutter / Dart', 'React Native', 'Docker', 'Cloudflare', 'Render', 'n8n'] },
];

type Small = { title: string; desc: string; year: string; href: string };
const gh = (repo: string) => `https://github.com/Yashvvvv/${repo}`;

export const APPS: Small[] = [
  { title: 'GCET Connect', desc: 'College assistant that streams Gemini answers and writes MCQs on any topic.', year: '2025–26', href: gh('GCET_CONNECT') },
  { title: 'ReadSphere', desc: 'Book tracker on Firebase and Google Books, with notes, ratings and reading stats.', year: '2025–26', href: gh('ReadSphere') },
  { title: 'Weather', desc: 'Current weather and a 7-day forecast, with city search and favourites saved in Room.', year: '2025', href: gh('jetweatherforecast') },
  { title: 'Voice Assistant', desc: 'Turns speech into text and answers with Gemini, keeping the conversation in context.', year: '2025', href: gh('Voice-Assistant-App') },
  { title: 'Vrid', desc: 'Blog reader with paged lists, dark mode and an offline cache.', year: '2024–25', href: gh('Vrid') },
];

export const BACKENDS: Small[] = [
  { title: 'NexusNotes', desc: 'The same notes API with JWT sign-in, written twice: Kotlin/Spring and Python/FastAPI.', year: '2025', href: gh('NexusNotesWebApp') },
  { title: 'SubtitlesGen', desc: 'Makes subtitles from a video, an audio file or a YouTube link, using Whisper.', year: '2025', href: gh('SubtitlesGen') },
  { title: 'Hospital Management', desc: 'Spring Boot + JPA API for patients, doctors and appointments, with JWT role-based access.', year: '2025', href: gh('Hospital_Management') },
  { title: 'ResumeAnalyzer', desc: 'Compares a resume with a job description using Gemini: match score, fit summary, missing skills.', year: '2025', href: gh('ResumeAnalyzer') },
];

/** Home page: the four worth a first look. */
export const MORE = [APPS[0], APPS[1], BACKENDS[0], BACKENDS[1]];

/** Home page: the short version of EXPERIENCE plus the degree. Dates match the resume. */
export const TIMELINE = [
  { title: 'AppStorys', role: 'Android Developer, Kotlin and Flutter SDKs', period: 'Dec 2025 – now' },
  { title: 'GDG on Campus GCET', role: 'App Development Lead', period: 'Sep 2024 – Jul 2025' },
  { title: 'Galgotias College', role: 'B.Tech, AI & Machine Learning', period: '2022 – 2026' },
];

export const EXPERIENCE: { role: string; org: string; period: string; points?: string[]; slug?: string }[] = [
  {
    role: 'Android Developer',
    org: 'AppStorys (AppVersal Pvt. Ltd.)',
    period: 'Dec 2025 to present',
    points: [
      'Android SDK: ship features across ~15 campaign formats in an in-app engagement SDK that runs inside other companies\' apps. I built spin-the-wheel, scratch card, the picture-in-picture video player and multi-slide surveys.',
      'Flutter SDK: port my Kotlin changes across so both SDKs behave the same, and added crash reporting, error handling and golden tests.',
      'Shared Kotlin core: designed and built a Kotlin Multiplatform core with Flutter and React Native bridges, published as ~30 alpha releases. Client apps still run the separate SDKs.',
      'Campaign QA tool: built a Node.js tool that checks each campaign from the dashboard to the rendered screen on all three SDKs. It caught two host-crashing bugs.',
    ],
    slug: 'appstorys-sdk',
  },
  { role: 'App Development Lead', org: 'GDG on Campus GCET', period: 'Sep 2024 to Jul 2025' },
];

export const RECOGNITION = ['Smart India Hackathon finalist', 'Best Beginner Team, Hack This Fall 4.0', '500+ DSA problems solved'];

export type Shot = { src: string; alt: string; w: number; h: number; mobile?: boolean };

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  kind: string;
  period: string;
  stack: string[];
  live?: string;
  github?: string;
  link?: { href: string; label: string };
  published?: string;
  summary: string;
  shots: Shot[];
  facts: { label: string; value: string }[];
  sections: { heading: string; body?: string[]; points?: string[] }[];
  decisions: { title: string; body: string }[];
  next: string[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'venuesync',
    name: 'VenueSync',
    title: "VenueSync: event ticketing that doesn't oversell",
    seoTitle: 'VenueSync case study: Spring Boot + Android ticketing that never oversells',
    description:
      'How Yash Sharma built VenueSync, an event ticketing platform with a Spring Boot API, a React web app and a native Android app: race-safe seat allocation, idempotent purchase, offline tickets and a stress test that proves it.',
    kind: 'Product · full-stack + Android',
    period: '2025 – now',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'React + TypeScript', 'Kotlin', 'Jetpack Compose', 'Hilt', 'Ktor', 'Auth0 (OIDC)', 'GitHub Actions'],
    live: 'https://venuesync.pages.dev/',
    github: 'https://github.com/Yashvvvv/VenueSync',
    summary:
      'Organizers publish events, attendees buy tickets, and door staff scan QR codes at the entrance. One Spring Boot API serves a React web app and a native Android app.',
    shots: [
      { src: '/work/venuesync-classic.webp', alt: 'VenueSync web app, Classic look: event discovery with Indian demo events', w: 1424, h: 890 },
      { src: '/work/venuesync-app-list.webp', alt: 'VenueSync Android app: events on sale', w: 810, h: 1800, mobile: true },
      { src: '/work/venuesync-app-event.webp', alt: 'VenueSync Android app: an event with its date, venue and tickets', w: 810, h: 1800, mobile: true },
      { src: '/work/venuesync-app-confirm.webp', alt: 'VenueSync Android app: confirming a ticket, with the total', w: 810, h: 1800, mobile: true },
      { src: '/work/venuesync-app-qr.webp', alt: 'VenueSync Android app: a bought ticket with its QR code', w: 810, h: 1800, mobile: true },
      { src: '/work/venuesync-app-hype.webp', alt: 'VenueSync Android app in the Hype look: one event per screen', w: 810, h: 1800, mobile: true },
      { src: '/work/venuesync-chooser.webp', alt: 'VenueSync first screen: pick the Hype or the Classic experience', w: 1440, h: 900 },
    ],
    facts: [
      { label: 'Stress test', value: '200 buyers, 50 seats: exactly 50 sold, 5 of 5 runs' },
      { label: 'Tests', value: '66 test classes (32 backend, 34 Android), CI on every PR' },
      { label: 'Clients', value: 'React web app (live) and native Android app' },
      { label: 'Auth', value: 'Auth0 OIDC with organizer, attendee and door-staff roles' },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Ticketing looks like a CRUD app until two people try to buy the last seat at the same moment. A ticket is money, so the system has to sell exactly the seats it has, never charge twice for one retry, and still let someone in at a door with bad signal.',
        ],
      },
      {
        heading: 'What I built',
        points: [
          'A modular-monolith Spring Boot API (users, events, tickets, validation) on PostgreSQL.',
          'Seat allocation under a pessimistic row lock, and purchase made idempotent with an Idempotency-Key header, so a retried request returns the same ticket instead of a second one.',
          'Optimistic versioning (@Version) on events: an edit saved on the web and another from the app a moment later can no longer silently undo each other. The stale one gets 409 EVENT_CHANGED.',
          'Rules that protect money: a sold ticket keeps its price, organizer edits can never delete sold tickets, and capacity can never drop below tickets already sold.',
          'An Android app in Compose with Hilt and Ktor: sign-in through AppAuth, tokens in a Keystore-backed store, tickets readable offline from an encrypted on-device store, and a QR scanner for door staff.',
          'Two complete UI "experiences", Hype and Classic, on both web and Android. The user picks one at first launch and can switch any time.',
        ],
      },
      {
        heading: 'Proving the lock matters',
        body: [
          'A claim like "race-safe" means nothing without a test that fails when the safety is removed. ConcurrentPurchaseStressTest sends 200 buyers at 50 seats against a real Postgres. With the lock it sells exactly 50 in 5 of 5 runs. With the lock removed it oversold in 4 of 5 runs, up to 58 tickets for 50 seats.',
          'It also fires 50 concurrent retries with one Idempotency-Key and checks that exactly one ticket exists.',
        ],
      },
      {
        heading: 'Security fixes from my own audit',
        points: [
          "The public rate limiter was keyed on X-Forwarded-For, which a caller can set to anything. It now keys on Cloudflare's client IP, in a bounded map.",
          'Once that map was full, the limiter let every new client through. I wrote a failing test first, then switched to LRU eviction. A replayed flood went from 1,000 of 1,000 requests through to 60 through and 940 refused.',
          'The door guest list showed masked emails but searched them by substring, so an address could be spelled out one character at a time. It now matches a full email only.',
          "Offline tickets were cleared on sign-out asynchronously, so the next account on a phone could see the previous one's tickets. They are now scoped to the signed-in user.",
          'Tickets could still be bought for an event moved back to draft. Purchases now require a published event.',
        ],
      },
    ],
    decisions: [
      {
        title: 'Pessimistic lock for seats, optimistic @Version for edits',
        body: 'Seats are contended and a lost race costs money, so buyers wait their turn. Event edits rarely collide, so the cheaper check is enough there.',
      },
      {
        title: 'Event photos in Postgres bytea, not object storage',
        body: 'At demo scale it is one system to run and back up. The code names the trigger for moving to S3: thousands of events.',
      },
      {
        title: 'Moved off self-hosted Keycloak to Auth0',
        body: 'The free-tier Keycloak server died and took its console-only config with it. A managed identity provider unblocked the Android sign-in work.',
      },
      {
        title: 'Android-only, with a KMP-ready core package',
        body: 'There is one mobile client, so a multiplatform build would only have added toolchain cost. The core package is kept free of Android types in case that changes.',
      },
    ],
    next: [
      'Key IPv6 clients by their /64 prefix in the rate limiter, since one user controls a whole /64.',
      'Move event photos to object storage once the event count makes Postgres the wrong place for them.',
      'Publish the Android app on the Play Store (closed test first).',
    ],
  },
  {
    slug: 'appstorys-sdk',
    name: 'Android and Flutter SDKs',
    title: "Android and Flutter SDKs that draw inside other people's apps",
    seoTitle: 'Android and Flutter SDK case study: in-app campaigns in Kotlin, Compose and Dart',
    description:
      'What Yash Sharma builds in the AppStorys Android and Flutter SDKs: spin-the-wheel, scratch card, picture-in-picture video and surveys in Jetpack Compose, Kotlin changes ported to Flutter, and cross-SDK testing.',
    kind: 'Day job · AppStorys (AppVersal Pvt. Ltd.)',
    period: 'Dec 2025 – now',
    published: '2026-12-29',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Coroutines & Flow', 'kotlinx.serialization', 'Flutter / Dart', 'Paparazzi', 'Maestro', 'Node.js'],
    summary:
      'AppStorys sells an in-app engagement SDK: a marketer designs a story, survey or scratch card on a dashboard, and the SDK renders it natively inside the client\'s app with no app release. I build campaign formats in the Kotlin SDK and bring the changes across to the Flutter SDK. These are the SDKs client apps run.',
    shots: [],
    facts: [
      { label: 'My role', value: 'Largest single contributor to the Android SDK' },
      { label: 'Android', value: 'Kotlin and Jetpack Compose, ~15 campaign formats' },
      { label: 'Flutter', value: 'Kotlin changes ported to Dart since September 2026' },
      { label: 'Testing', value: 'Screenshot tests, Flutter golden tests and flows on a real phone' },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          "Every campaign renders inside an app I don't control: its theme, its navigation, its lifecycle, its build rules. The SDK has to draw on top of all that, look the way the marketer designed it, and never take the host app down with it.",
        ],
      },
      {
        heading: 'What I built in Kotlin',
        points: [
          'Spin-the-wheel and scratch card, two new campaign formats, from the data model to the reward screen. Spin counts survive an app restart.',
          'The picture-in-picture video player, and a button system that modals and pinned banners reuse.',
          'Multi-slide surveys, and one shared text component so every format styles its text the same way.',
          "Compose UI that draws over any host screen without owning its navigation: unidirectional state, lifecycle-safe side effects, recomposition-aware rendering.",
          'Fixes across stories, modals, CSAT dialogs and tooltips.',
        ],
      },
      {
        heading: 'What I do in Flutter',
        points: [
          'Port the changes I make in the Kotlin SDK to Dart, so a campaign behaves the same on both.',
          'Added crash reporting, and ported the error handling from Kotlin.',
          'Made campaigns re-check on every screen change, to match the Kotlin SDK.',
          'Added golden tests and accessibility labels.',
        ],
      },
      {
        heading: 'Testing all of them',
        body: [
          'I built a Node.js QA tool that checks each campaign from the dashboard to the rendered screen on the Kotlin, Flutter and React Native SDKs: what was published, what the SDK parsed, what it drew, and whether the taps were tracked. It caught two host-crashing bugs.',
        ],
      },
    ],
    decisions: [
      { title: 'The dashboard drives the look', body: 'Sizes, colours and padding come from the campaign data, so a marketer can restyle a campaign without waiting for an app release.' },
      { title: 'State belongs to one campaign', body: "Spin counts persist across sessions, but a new campaign never inherits the old one's." },
      { title: 'A skipped check is not a pass', body: "If the QA tool couldn't look at something, it reports a skip. Green only means it compared and it matched." },
    ],
    next: ['This is company work, so this page stays at architecture level: no code, client names or internal metrics.'],
  },
  {
    slug: 'kmp-sdk',
    name: 'Shared Kotlin core',
    title: 'One Kotlin core for three SDKs',
    seoTitle: 'Kotlin Multiplatform case study: one shared core for Android, Flutter and React Native SDKs',
    description:
      'How Yash Sharma designed and built a Kotlin Multiplatform shared core for the Android, Flutter and React Native SDKs at AppStorys, published as ~30 alpha releases.',
    kind: 'Day job · AppStorys (AppVersal Pvt. Ltd.)',
    period: 'Mar – May 2026',
    stack: ['Kotlin Multiplatform', 'Ktor', 'kotlinx.serialization', 'Coroutines & StateFlow', 'expect/actual', 'Jetpack Compose', 'Flutter MethodChannel', 'React Native', 'JitPack'],
    link: { href: 'https://pub.dev/packages/appstorys_flutter', label: 'Flutter alpha on pub.dev' },
    summary:
      'The AppStorys Android, Flutter and React Native SDKs each carry their own copy of the same logic. I designed and built one Kotlin core they could share, and published it as ~30 alpha releases. It is not in client apps yet: they still run the separate SDKs, which I keep working on.',
    shots: [],
    facts: [
      { label: 'Status', value: 'Alpha. Client apps run the separate SDKs today' },
      { label: 'Releases', value: '~30 alpha releases of the shared core via JitPack' },
      { label: 'Formats', value: '~15 campaign types modelled in the core' },
      { label: 'My role', value: 'Largest single contributor to the cross-platform repo' },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'There was a Kotlin/Compose Android SDK, plus separate Flutter and React Native SDKs that each re-implemented the same networking, models, campaign rules and event tracking. Every fix had to be made three times, and the three drifted apart.',
          "Inside the Android SDK, the entry point had grown into a god object of about 2,600 lines that mixed the controller with all of the Compose UI. You can't share a class that also draws pixels.",
        ],
      },
      {
        heading: 'What I did',
        points: [
          'Untangled first: pulled user management, event tracking and the campaign engine out of the god object, so there was logic that could move at all.',
          'Built a Kotlin Multiplatform shared-core module holding the networking (rewritten from Retrofit to Ktor, because Retrofit is JVM-only), every campaign model and serializer, the campaign engine (eligibility, screen matching, trigger events), event tracking, caching and user identity.',
          'Put one facade in front of the core, so each platform bridge calls the same small API and stays thin.',
          'Wrote the Flutter plugin over the core through MethodChannel, the React Native bridge, and streamed live campaign state from the core\'s StateFlows to Flutter and Swift.',
          'Published the core through JitPack (~30 alpha releases), with a Gradle switch between the local core and the published one for fast iteration.',
        ],
      },
      {
        heading: 'What stays native, deliberately',
        body: [
          'All UI (Compose, Dart widgets, React Native components), lifecycle handling, platform storage and device info. Logic is shared, pixels are not: each platform still renders campaigns the way its developers expect.',
        ],
      },
    ],
    decisions: [
      { title: 'Split before porting', body: 'Moving a 2,600-line class that draws UI into common code is impossible. Separating controller from UI was the real first step.' },
      { title: 'Retrofit → Ktor', body: 'Networking had to run in common code, and Retrofit only runs on the JVM.' },
      { title: 'One facade', body: 'Bridges talk to one door into the core, so the Flutter and React Native layers stay small and look alike.' },
    ],
    next: [
      'The core is built and published, but the separate SDKs are what client apps use, so that is where my day-to-day work goes.',
      'This is company work, so this page stays at architecture level: no code, client names or internal metrics.',
    ],
  },
  {
    slug: 'pharmalens',
    name: 'PharmaLens / MedAssist',
    title: 'PharmaLens: multi-tenant pharmacy software',
    seoTitle: 'PharmaLens case study: multi-tenant Spring Boot SaaS with a Compose Android app',
    description:
      'How Yash Sharma built PharmaLens / MedAssist, multi-tenant pharmacy software for Indian chemists with a customer app on the same Spring Boot backend: tenant isolation, first-expiry-first stock under concurrency, and token rotation.',
    kind: 'Product · full-stack + Android',
    period: '2025 – now',
    stack: ['Spring Boot 4', 'Hibernate @TenantId', 'PostgreSQL', 'Flyway', 'Testcontainers', 'Gemini', 'Kotlin', 'Jetpack Compose', 'Ktor'],
    github: 'https://github.com/Yashvvvv/MedAssist-FullStack',
    summary:
      'Pharmacy software for Indian chemists, plus an app for their customers, on one backend. Many shops share one database, and one shop must never see another\'s stock, sales or customers.',
    shots: [
      { src: '/work/medassist-dashboard.webp', alt: 'MedAssist staff app: pharmacy dashboard', w: 330, h: 733, mobile: true },
      { src: '/work/medassist-bill.webp', alt: 'MedAssist staff app: new bill', w: 330, h: 733, mobile: true },
      { src: '/work/medassist-explore.webp', alt: 'MedAssist customer app: explore', w: 330, h: 733, mobile: true },
      { src: '/work/medassist-pharmacy.webp', alt: "MedAssist customer app: a pharmacy's page", w: 330, h: 733, mobile: true },
    ],
    facts: [
      { label: 'Stress test', value: '200 concurrent sales of 50 units: exactly 50 sold, 150 refused, in CI' },
      { label: 'Backend', value: '126 Java files across 20 modules' },
      { label: 'Android', value: 'One app, two experiences: patient app and staff POS' },
      { label: 'E2E', value: 'Compose test on an emulator against the real backend + Postgres in CI' },
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Many pharmacies share one database, but one shop must never see another\'s data. Stock has to sell first-expiry-first while several counters bill at once, and invoices have to follow GST rules.',
        ],
      },
      {
        heading: 'What I built',
        points: [
          'Shared-schema multi-tenancy with Hibernate @TenantId, resolved per request from the JWT. I also listed the 7 native SQL queries that bypass it, and made each take its tenant explicitly or be public by design.',
          'First-expiry-first stock batches allocated under row locks, GST invoices, idempotent checkout, returns and credit notes.',
          'Refresh tokens rotated on every use; reusing an old one revokes the whole family.',
          'Rate limits on auth, public and AI endpoints, cached Gemini answers, and plan quotas.',
          'One Android binary that routes to a patient app or a staff point-of-sale app by role at sign-in. Concurrent 401s share a single Mutex-guarded refresh.',
        ],
      },
      {
        heading: 'Proof',
        body: [
          'ConcurrentSalesStressTest runs 200 concurrent sales against 50 units across two batches: exactly 50 succeed, 150 are refused, stock ends at 0. It runs in CI, five times per build.',
          'A Compose end-to-end test runs on an emulator in CI against the real backend and Postgres in Docker.',
        ],
      },
    ],
    decisions: [
      { title: 'Shared schema with a tenant column, not a schema per tenant', body: 'Cheap to run and migrate for many small shops. The cost is that native SQL skips the filter, so those queries are listed and handled one by one.' },
      { title: 'A retry policy limited to safe requests', body: 'The Android client only retries GETs and POSTs that carry an Idempotency-Key, so a flaky network can never bill twice.' },
    ],
    next: ['Finish the Play Store release of the Android app.'],
  },
];

export const caseBySlug = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
