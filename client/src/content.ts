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
  { title: 'You describe it', body: 'Use the form, email or LinkedIn. I reply within 24 hours.' },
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

export const EARLIER: { title: string; desc: string; year: string; href?: string }[] = [
  { title: 'GCET Connect', desc: 'College assistant: streaming Gemini chat and an MCQ generator', year: '2025', href: 'https://github.com/Yashvvvv/GCET_CONNECT' },
  { title: 'ReadSphere', desc: 'Android book companion on Firebase, with deliberate motion design', year: '2025', href: 'https://github.com/Yashvvvv/ReadSphere' },
  { title: 'NexusNotes', desc: 'The same JWT notes API written twice: Kotlin/Spring and Python/FastAPI', year: '2025', href: 'https://github.com/Yashvvvv/NexusNotesWebApp' },
  { title: 'SubtitlesGen', desc: 'Whisper-based subtitle generator', year: '2025', href: 'https://github.com/Yashvvvv/SubtitlesGen' },
  { title: 'Hospital Management', desc: 'Spring Boot + JPA backend with JWT role-based access', year: '2025', href: 'https://github.com/Yashvvvv/Hospital_Management' },
  { title: 'Android practice apps', desc: 'Weather, voice assistant, blog reader', year: '2024–25' },
];

/** Home page: the short version of EXPERIENCE plus the degree. Dates match the resume. */
export const TIMELINE = [
  { title: 'AppStorys', role: 'Android Developer, full time', period: 'Dec 2025 – now' },
  { title: 'GDG on Campus GCET', role: 'App Development Lead', period: 'Sep 2024 – Jul 2025' },
  { title: 'Galgotias College', role: 'B.Tech, AI & Machine Learning', period: '2022 – 2026' },
];

export const EXPERIENCE: { role: string; org: string; period: string; points?: string[]; slug?: string }[] = [
  {
    role: 'Android Developer',
    org: 'AppStorys (AppVersal Pvt. Ltd.)',
    period: 'Dec 2025 to present',
    points: [
      'Ship features across ~15 campaign formats in an in-app engagement SDK that runs inside other companies\' apps. I built the scratch-card and spin-the-wheel formats.',
      'Moved the logic of three separate SDKs into one Kotlin Multiplatform core, with Flutter and React Native bridges, published as ~30 alpha releases.',
      'Built a campaign QA tool in Node.js that checks each campaign from the dashboard to the rendered screen on all three SDKs. It caught two host-crashing bugs before release.',
    ],
    slug: 'kmp-sdk',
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
      { src: '/work/venuesync-classic.webp', alt: 'VenueSync web app, Classic look: event discovery with Indian demo events', w: 1440, h: 900 },
      { src: '/work/venuesync-mobile.webp', alt: 'VenueSync website on a phone', w: 780, h: 1688, mobile: true },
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
    slug: 'kmp-sdk',
    name: 'One Kotlin core, three SDKs',
    title: 'One Kotlin core behind three SDKs',
    seoTitle: 'Kotlin Multiplatform SDK case study: one shared core for Android, Flutter and React Native',
    description:
      'How Yash Sharma re-architected a production in-app engagement SDK around a Kotlin Multiplatform shared core used by the Android, Flutter and React Native SDKs, at AppStorys.',
    kind: 'Day job · AppStorys (AppVersal Pvt. Ltd.)',
    period: 'Dec 2025 – now',
    stack: ['Kotlin Multiplatform', 'Ktor', 'kotlinx.serialization', 'Coroutines & StateFlow', 'expect/actual', 'Jetpack Compose', 'Flutter MethodChannel', 'React Native', 'JitPack'],
    summary:
      'AppStorys sells an in-app engagement SDK: a marketer designs a story, survey or scratch card on a dashboard, and the SDK renders it natively inside the client\'s app with no app release. I work on the Android SDK and led its move to a shared Kotlin core.',
    shots: [],
    facts: [
      { label: 'Platforms', value: 'Android, Flutter and React Native on one core' },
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
      {
        heading: 'The Compose side',
        points: [
          'Campaign UI that draws over any host app\'s screens without owning their navigation: unidirectional state, lifecycle-safe side effects, recomposition-aware rendering.',
          'Shipped across ~15 campaign formats, including stories, surveys, CSAT, modals and picture-in-picture video. I built the scratch-card and spin-the-wheel formats.',
        ],
      },
    ],
    decisions: [
      { title: 'Split before porting', body: 'Moving a 2,600-line class that draws UI into common code is impossible. Separating controller from UI was the real first step.' },
      { title: 'Retrofit → Ktor', body: 'Networking had to run in common code, and Retrofit only runs on the JVM.' },
      { title: 'One facade', body: 'Bridges talk to one door into the core, so the Flutter and React Native layers stay small and look alike.' },
    ],
    next: [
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
