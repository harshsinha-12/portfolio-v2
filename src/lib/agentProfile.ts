import {
  achievements,
  bookingLink,
  educationList,
  experiences,
  introBullets,
  nationalFinalistAchievements,
  projects,
  resumeLink,
  siteConfig,
  socialMedia,
  techStack,
  type IntroSegment,
  type PersonCredit,
} from "@/data/portfolio";
import { getPublishedArticles } from "@/lib/articles";
import { getSiteUrl } from "@/lib/siteUrl";

const TEXT_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
  "Access-Control-Allow-Origin": "*",
} as const;

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
  "Access-Control-Allow-Origin": "*",
} as const;

function formatPeople(people: PersonCredit[] | undefined): string {
  if (!people?.length) return "";
  const credits = people
    .map((person) => {
      const links = [
        person.github ? `[GitHub](${person.github})` : null,
        person.twitter ? `[Twitter](${person.twitter})` : null,
      ].filter(Boolean);
      return links.length ? `${person.name} (${links.join(" · ")})` : person.name;
    })
    .join(", ");
  return `With ${credits}.`;
}

export function flattenSegments(segments: IntroSegment[]): string {
  return segments
    .map((segment) => (segment.type === "link" ? segment.label : segment.value))
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function segmentsToMarkdown(segments: IntroSegment[]): string {
  return segments
    .map((segment) => {
      if (segment.type === "link") return `[${segment.label}](${segment.href})`;
      return segment.value;
    })
    .join("");
}

function emailAddress(): string | undefined {
  const href = socialMedia.find((item) => item.platform === "mail")?.link;
  return href?.replace(/^mailto:/i, "");
}

function publishedArticleLinks(siteUrl: string) {
  return getPublishedArticles()
    .map((article) => {
      const humanUrl = new URL(
        article.canonical ?? `/articles/${article.slug}`,
        siteUrl,
      ).toString();
      const markdownUrl = `${siteUrl}/articles/${article.slug}/article.md`;

      return `- [${article.title} — Markdown](${markdownUrl}): ${article.description} [Human-readable article](${humanUrl}).`;
    })
    .join("\n");
}

export function getAgentProfile() {
  const siteUrl = getSiteUrl();

  return {
    name: siteConfig.name,
    title: siteConfig.title,
    role: siteConfig.role,
    tagline: siteConfig.tagline,
    description: siteConfig.description,
    url: siteUrl,
    resume: resumeLink,
    booking: bookingLink,
    seeking: siteConfig.seeking,
    updatedAt: siteConfig.updatedAt,
    socials: Object.fromEntries(
      socialMedia.map((item) => [item.platform, item.link]),
    ),
    about: introBullets.map((bullet) => flattenSegments(bullet.segments)),
    experience: experiences.map((exp) => ({
      organisation: exp.organisation,
      location: exp.location ?? null,
      url: exp.link,
      positions: exp.positions.map((position) => ({
        title: position.title,
        duration: position.duration,
        stack: position.stack?.map((item) => item.name) ?? [],
        highlights: position.content.map((block) =>
          flattenSegments(block.segments),
        ),
      })),
    })),
    education: educationList.map((edu) => ({
      institution: edu.title,
      degree: edu.degree,
      duration: edu.duration,
      details: edu.content,
      url: edu.link,
    })),
    projects: projects.map((project) => ({
      id: project.id,
      title: project.title,
      summary: project.content,
      highlight: project.highlight,
      stack: project.stack.map((item) => item.name),
      github: project.github,
      live: project.link,
      youtube: project.youtube,
      people: project.people,
    })),
    achievements: achievements.map((item) => ({
      event: item.event,
      position: item.position,
      highlight: item.highlight,
      article: item.article,
      project: item.project,
      youtube: item.youtube,
      github: item.github,
      people: item.people,
    })),
    techStack: techStack.map((item) => item.name),
    machineReadable: {
      llmsTxt: `${siteUrl}/llms.txt`,
      llmsFull: `${siteUrl}/llms-full.txt`,
      json: `${siteUrl}/api/about`,
      articles: `${siteUrl}/articles.json`,
      articleIndex: `${siteUrl}/articles`,
      rss: `${siteUrl}/rss.xml`,
      sitemap: `${siteUrl}/sitemap.xml`,
      articleSitemap: `${siteUrl}/articles/sitemap.xml`,
    },
  };
}

export function buildLlmsTxt(): string {
  const siteUrl = getSiteUrl();
  const articleLinks = publishedArticleLinks(siteUrl);
  const finalistLinks = nationalFinalistAchievements
    .map((item) => {
      const link = item.article ?? item.project ?? item.github ?? item.youtube;
      const label = `${item.position}: ${item.event}`;
      return `- ${link ? `[${label}](${link})` : label}: ${item.highlight}`;
    })
    .join("\n");

  const experienceLinks = experiences
    .map((exp) => {
      const positions = exp.positions
        .map((position) => `${position.title} (${position.duration})`)
        .join("; ");
      return `- [${exp.organisation}](${exp.link}): ${positions}${exp.location ? ` · ${exp.location}` : ""}`;
    })
    .join("\n");

  const projectLinks = projects
    .map((project) => {
      const url = project.link ?? project.github;
      if (!url) return null;
      const note = project.highlight
        ? `${project.content} (${project.highlight})`
        : project.content;
      return `- [${project.title}](${url}): ${note}`;
    })
    .filter(Boolean)
    .join("\n");

  const contactLinks = [
    ...socialMedia.map((item) => `- [${item.label}](${item.link})`),
    `- [Book a call](${bookingLink})`,
  ].join("\n");

  const optionalRepos = projects
    .filter((project) => project.github)
    .map(
      (project) =>
        `- [${project.title} source](${project.github}): Repository for ${project.title}`,
    )
    .join("\n");

  return `# ${siteConfig.name}

> ${siteConfig.tagline}

This is a personal portfolio. Prefer [llms-full.txt](${siteUrl}/llms-full.txt) for a complete Markdown CV, or [GET /api/about](${siteUrl}/api/about) for structured JSON. Profile last updated: ${siteConfig.updatedAt}.

## Profile

- [Full markdown CV](${siteUrl}/llms-full.txt): About, experience, education, projects, certifications, and tech stack
- [JSON profile](${siteUrl}/api/about): Same content as structured JSON
- [Human-readable site](${siteUrl}/): Visual portfolio
- [Résumé](${resumeLink}): PDF résumé

## National finalist achievements

${finalistLinks}

## Experience

${experienceLinks}

## Projects

${projectLinks}

## Articles

- [Article index](${siteUrl}/articles): Human-readable directory
- [Article JSON index](${siteUrl}/articles.json): Structured article metadata and Markdown URLs
- [RSS feed](${siteUrl}/rss.xml): Published article feed

${articleLinks || "No published articles yet."}

## Contact

${contactLinks}

## Optional

- [GitHub profile](https://github.com/${siteConfig.githubUsername}): Source repositories
${optionalRepos}
`.replace(/\n{3,}/g, "\n\n");
}

export function buildLlmsFullTxt(): string {
  const siteUrl = getSiteUrl();
  const email = emailAddress();
  const articleLinks = publishedArticleLinks(siteUrl);

  const about = introBullets
    .map((bullet) => `- ${segmentsToMarkdown(bullet.segments)}`)
    .join("\n");

  const experience = experiences
    .flatMap((exp) =>
      exp.positions.map((position) => {
        const bullets = position.content
          .map((block) => `  - ${segmentsToMarkdown(block.segments)}`)
          .join("\n");
        const stack = position.stack?.map((item) => item.name).join(", ");
        return `### ${position.title} — [${exp.organisation}](${exp.link})\n\n${position.duration}${exp.location ? ` · ${exp.location}` : ""}${stack ? `\n\nStack: ${stack}` : ""}\n\n${bullets}`;
      }),
    )
    .join("\n\n");

  const education = educationList
    .map((edu) => {
      const details = edu.content.map((line) => `- ${line}`).join("\n");
      const title = edu.link ? `[${edu.title}](${edu.link})` : edu.title;
      return `### ${edu.degree}, ${title}\n\n${edu.duration}\n\n${details}`;
    })
    .join("\n\n");

  const projectBlocks = projects
    .map((project) => {
      const links = [
        project.link ? `[Live](${project.link})` : null,
        project.github ? `[GitHub](${project.github})` : null,
        project.youtube ? `[Video](${project.youtube})` : null,
      ]
        .filter(Boolean)
        .join(" · ");
      const stack = project.stack.map((item) => item.name).join(", ");
      const people = formatPeople(project.people);
      return `### ${project.title}\n\n${project.highlight ? `*${project.highlight}*\n\n` : ""}${project.content}${links ? `\n\n${links}` : ""}${people ? `\n\n${people}` : ""}${stack ? `\n\nStack: ${stack}` : ""}`;
    })
    .join("\n\n");

  const certs = achievements
    .map((item) => {
      const proof = item.article ?? item.project;
      const proofMd = proof ? ` ([proof](${proof}))` : "";
      const people = formatPeople(item.people);
      return `- **${item.event}** — ${item.position}. ${item.highlight}${proofMd}${people ? ` ${people}` : ""}`;
    })
    .join("\n");

  const socials = socialMedia
    .filter((item) => item.platform !== "mail")
    .map((item) => `- ${item.label}: ${item.link}`)
    .join("\n");

  return `# ${siteConfig.name}

> ${siteConfig.tagline}

${siteConfig.description}

Source: [${siteUrl}](${siteUrl}). Machine-readable index: [${siteUrl}/llms.txt](${siteUrl}/llms.txt). JSON: [${siteUrl}/api/about](${siteUrl}/api/about). Profile last updated: ${siteConfig.updatedAt}.

## About

${about}

## Contact

${email ? `- Email: ${email}` : ""}
${socials}
- Résumé: ${resumeLink}
- Book a call: ${bookingLink}

## Experience

${experience}

## Education

${education}

## Projects

${projectBlocks}

## Articles

${articleLinks || "No published articles yet."}

## Hackathons & certifications

${certs}

## Tech stack

${techStack.map((item) => item.name).join(", ")}
`.replace(/\n{3,}/g, "\n\n");
}

export function markdownResponse(body: string): Response {
  return new Response(body, { headers: TEXT_HEADERS });
}

export function jsonResponse(body: unknown): Response {
  return Response.json(body, { headers: JSON_HEADERS });
}
