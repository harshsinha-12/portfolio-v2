import {
  educationList,
  nationalFinalistAchievements,
  siteConfig,
  socialMedia,
  techStack,
} from "@/data/portfolio";
import { getSiteUrl } from "@/lib/siteUrl";

export function getPersonId(): string {
  return `${getSiteUrl()}/#person`;
}

export function buildProfilePageJsonLd() {
  const siteUrl = getSiteUrl();
  const profileUrl = new URL("/", siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${profileUrl}#profile`,
    url: profileUrl,
    name: siteConfig.title,
    dateModified: siteConfig.updatedAt,
    mainEntity: {
      "@type": "Person",
      "@id": getPersonId(),
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      description: siteConfig.description,
      url: profileUrl,
      image: new URL("/assets/profile-pic.jpg", siteUrl).toString(),
      sameAs: socialMedia
        .filter((item) => item.platform !== "mail")
        .map((item) => item.link),
      // The current education is an affiliation, not a completed degree.
      affiliation: educationList.map((edu) => ({
        "@type": "CollegeOrUniversity",
        name: edu.title,
        url: edu.link,
      })),
      award: nationalFinalistAchievements.map(
        (item) => `${item.position}: ${item.event}`,
      ),
      knowsAbout: techStack.map((item) => item.name),
    },
  };
}

/** Escape HTML-significant characters before embedding JSON-LD in a script. */
export function serializeJsonLd(value: object): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
