import type { CaseStudy } from "$lib/data/work";

export const SITE_URL = "https://riteekrakesh.tech";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/profile-pic%20(4).png`;

export const SAME_AS = [
  "https://github.com/Riteek712",
  "https://www.linkedin.com/in/riteek-rakesh-459299208",
  "https://x.com/RiteekRakesh"
];

export function serializeJsonLd(data: Record<string, unknown> | Record<string, unknown>[]): string {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}<\/script>`;
}

export function getPersonSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Riteek Rakesh",
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    jobTitle: "AI & GTM Engineer",
    description:
      "AI & GTM Engineer building production AI systems, voice AI pipelines, intelligent agents, and B2B growth automation.",
    email: "mailto:riteek7.12@gmail.com",
    sameAs: SAME_AS,
    knowsAbout: [
      "AI Engineering",
      "GTM Engineering",
      "Voice AI Systems",
      "STT LLM TTS Pipelines",
      "AI Agents",
      "Tool Calling",
      "B2B Growth Automation",
      "AI-Powered Prospecting",
      "Python",
      "Go",
      "TypeScript",
      "PostgreSQL",
      "FastAPI",
      "AWS"
    ]
  };
}

export function getWebSiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Riteek Rakesh | AI & GTM Engineer",
    description:
      "Portfolio of Riteek Rakesh, AI & GTM Engineer building AI-powered products, agents, voice AI pipelines, and B2B growth systems.",
    publisher: {
      "@id": `${SITE_URL}/#person`
    }
  };
}

export function getProfilePageSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: "Riteek Rakesh | AI & GTM Engineer Building AI Products",
    mainEntity: {
      "@id": `${SITE_URL}/#person`
    }
  };
}

export function getCaseStudySchema(study: CaseStudy): Record<string, unknown> {
  const url = `${SITE_URL}/work/${study.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#work`,
    url,
    name: study.title,
    headline: study.title,
    description: study.summary,
    image: study.image ? `${SITE_URL}${study.image}` : DEFAULT_OG_IMAGE,
    author: {
      "@id": `${SITE_URL}/#person`
    },
    keywords: study.tags.join(", "),
    genre: study.domain
  };
}
