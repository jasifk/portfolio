import { siteConfig } from "@/config/site"
import type { Project } from "@/config/work"

const { url, name } = siteConfig

// Stable ids so every page points at the same person and site
const personId = `${url}/#person`
const websiteId = `${url}/#website`

// Google wants a full date-time with timezone here, not just a date (IST)
const toDateTime = (date: string) => `${date}T00:00:00+05:30`

const person = {
  "@type": "Person",
  "@id": personId,
  name,
  alternateName: siteConfig.alternateName,
  url,
  image: `${url}/profile-pic.jpg`,
  description: siteConfig.description,
  jobTitle: "Backend Tech Lead",
  worksFor: {
    "@type": "Organization",
    name: "Winmore",
    url: "https://winmore.io",
  },
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  sameAs: [
    siteConfig.links.linkedIn,
    siteConfig.links.github,
    siteConfig.links.x,
  ],
  knowsAbout: ["Node.js", "TypeScript", "AWS", "PostgreSQL", "Microservices"],
}

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url,
  name,
  inLanguage: "en",
  publisher: { "@id": personId },
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      {
        "@type": "ProfilePage",
        "@id": `${url}/#profile`,
        url,
        name: siteConfig.title,
        isPartOf: { "@id": websiteId },
        dateModified: toDateTime(siteConfig.updated),
        mainEntity: { "@id": personId },
      },
      person,
    ],
  }
}

export function caseStudyJsonLd(project: Project) {
  const pageUrl = `${url}/work/${project.slug}`

  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      person,
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: `${project.name} case study`,
        description: project.summary,
        image: `${url}${project.image}`,
        datePublished: toDateTime(project.published),
        dateModified: toDateTime(project.updated),
        author: { "@id": personId },
        publisher: { "@id": personId },
        isPartOf: { "@id": websiteId },
        mainEntityOfPage: pageUrl,
        about: {
          "@type": "Organization",
          name: project.name,
          url: project.link,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name, item: url },
          {
            "@type": "ListItem",
            position: 2,
            name: `${project.name} case study`,
            item: pageUrl,
          },
        ],
      },
    ],
  }
}
