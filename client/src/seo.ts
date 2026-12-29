import { CASE_STUDIES, SITE } from '@/content';

export type PageMeta = {
  path: string; // canonical path, no trailing slash except "/"
  title: string;
  description: string;
  image: string; // absolute URL
  imageAlt: string;
  type: 'website' | 'article';
  jsonLd: object[];
};

const PERSON = {
  '@type': 'Person',
  '@id': `${SITE.url}/#person`,
  name: SITE.name,
  url: `${SITE.url}/`,
  image: `${SITE.url}/headshot.png`,
  email: `mailto:${SITE.email}`,
  jobTitle: 'Android Developer',
  description:
    'Android and full-stack engineer: Kotlin, Jetpack Compose, Kotlin Multiplatform, Spring Boot and React. Available for full-time roles and freelance projects.',
  worksFor: { '@type': 'Organization', name: 'AppStorys (AppVersal Pvt. Ltd.)' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Galgotias College of Engineering and Technology' },
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
  knowsAbout: [
    'Android development', 'Kotlin', 'Jetpack Compose', 'Kotlin Multiplatform', 'Spring Boot',
    'Java', 'PostgreSQL', 'React', 'TypeScript', 'REST APIs', 'OAuth2 / OIDC',
  ],
  sameAs: [SITE.github, SITE.linkedin],
};

const HOME: PageMeta = {
  path: '/',
  title: 'Yash Sharma | Android & Full-Stack Developer (Kotlin, Compose, Spring Boot)',
  description:
    'Android and full-stack developer in India building Kotlin/Jetpack Compose apps and the Spring Boot backends behind them. Kotlin and Flutter SDK work at AppStorys. Open to full-time roles and freelance projects.',
  image: `${SITE.url}/og.png`,
  imageAlt: 'Yash Sharma, Android and full-stack developer',
  type: 'website',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${SITE.url}/#profile`,
      url: `${SITE.url}/`,
      name: 'Yash Sharma, Android & full-stack developer',
      inLanguage: 'en',
      mainEntity: PERSON,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: 'Yash Sharma',
      publisher: { '@id': `${SITE.url}/#person` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Yash Sharma: Android & full-stack development',
      url: `${SITE.url}/`,
      image: `${SITE.url}/og.png`,
      areaServed: 'Worldwide',
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      founder: { '@id': `${SITE.url}/#person` },
      serviceType: ['Android app development', 'Spring Boot backend development', 'React web development', 'Kotlin Multiplatform'],
    },
  ],
};

const subPage = (path: string, name: string, title: string, description: string, type: string): PageMeta => ({
  ...HOME,
  path,
  title,
  description,
  jsonLd: [
    { '@context': 'https://schema.org', '@type': type, name, url: `${SITE.url}${path}`, description, inLanguage: 'en', about: PERSON },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name, item: `${SITE.url}${path}` },
      ],
    },
  ],
});

export const PAGES: PageMeta[] = [
  HOME,
  subPage('/projects', 'Projects', 'Projects: Android and Flutter SDKs, Android apps and Spring Boot backends | Yash Sharma',
    'Android and Flutter SDK work at AppStorys, VenueSync, PharmaLens / MedAssist, a Kotlin Multiplatform core, and more Android and Spring Boot projects by Yash Sharma.', 'CollectionPage'),
  subPage('/about', 'About', 'About Yash Sharma | Android developer, Kotlin and Spring Boot',
    'Yash Sharma is an Android developer at AppStorys working on Kotlin and Flutter SDKs. Experience, skills, education and resumes.', 'AboutPage'),
  subPage('/resume', 'Resume', 'Resume: Android and full-stack developer | Yash Sharma',
    'One-page PDF resumes of Yash Sharma: one for Android roles (Kotlin, Jetpack Compose, SDKs) and one for full-stack roles (Spring Boot, PostgreSQL, React).', 'WebPage'),
  ...CASE_STUDIES.map<PageMeta>((cs) => ({
    path: `/work/${cs.slug}`,
    title: `${cs.seoTitle} | Yash Sharma`,
    description: cs.description,
    image: `${SITE.url}/og/${cs.slug}.png`,
    imageAlt: cs.title,
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: cs.title,
        description: cs.description,
        image: `${SITE.url}/og/${cs.slug}.png`,
        url: `${SITE.url}/work/${cs.slug}`,
        mainEntityOfPage: `${SITE.url}/work/${cs.slug}`,
        author: PERSON,
        publisher: { '@id': `${SITE.url}/#person` },
        datePublished: cs.published ?? '2026-11-04',
        dateModified: '2026-12-29',
        keywords: cs.stack.join(', '),
        inLanguage: 'en',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE.url}/projects` },
          { '@type': 'ListItem', position: 3, name: cs.name, item: `${SITE.url}/work/${cs.slug}` },
        ],
      },
    ],
  })),
];

export const NOT_FOUND_META: PageMeta = {
  ...HOME,
  path: '/404',
  title: 'Page not found | Yash Sharma',
  description: 'This page does not exist. See Yash Sharma\'s Android and full-stack work instead.',
  jsonLd: [],
};

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function headTags(m: PageMeta, opts: { noindex?: boolean } = {}) {
  const url = `${SITE.url}${m.path === '/' ? '/' : m.path}`;
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    opts.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${m.type}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="Yash Sharma" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${m.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${m.image}" />`,
    ...m.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.join('\n    ');
}
