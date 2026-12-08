import { profile } from "./profile";
import type { Publication } from "./publications";

export function personStructuredData(site: URL) {
  return {
    "@type": "Person",
    "@id": new URL("/#person", site).href,
    name: profile.name,
    url: new URL("/about/", site).href,
    jobTitle: profile.role,
    sameAs: [profile.linkedin, profile.scholar, profile.github],
    knowsAbout: ["Machine learning", "Remote sensing", "Precision agriculture", "Electrical engineering"],
  };
}

export function publicationStructuredData(publication: Publication, site: URL) {
  const { title, summary, url, year, authors, venue, kind } = publication;
  return {
    "@type": "ScholarlyArticle",
    "@id": url,
    headline: title,
    description: summary,
    url,
    datePublished: String(year),
    author: authors.split(/,\s*(?:and\s+)?|\s+and\s+/).map((name) =>
      /\bNesar$/.test(name)
        ? { "@type": "Person", "@id": new URL("/#person", site).href, name: profile.name }
        : { "@type": "Person", name },
    ),
    isPartOf: { "@type": kind === "Conference paper" ? "CreativeWork" : "Periodical", name: venue },
    ...(url.startsWith("https://doi.org/") ? { identifier: url.slice("https://doi.org/".length) } : {}),
  };
}
