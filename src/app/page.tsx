import { SiteShell } from "@/components/layout/SiteShell";
import { getAllArticles } from "@/lib/articles";
import { fetchGitHubContributions } from "@/lib/githubContributions";
import { fetchGitHubActivity } from "@/lib/githubActivity";
import { fetchExternalOSSContributions } from "@/lib/externalContributions";
import { getScalioPRStats } from "@/lib/scalioPullRequests";
import { ossContributions, siteConfig } from "@/data/portfolio";
import { buildProfilePageJsonLd, serializeJsonLd } from "@/lib/profileSeo";

export default async function Home() {
  let initialContributions;

  try {
    initialContributions = await fetchGitHubContributions(siteConfig.githubUsername);
  } catch {
    initialContributions = undefined;
  }

  const scalioPRStats = getScalioPRStats(siteConfig.githubUsername);
  const [externalContributions, githubActivity] = await Promise.all([
    fetchExternalOSSContributions(siteConfig.githubUsername),
    fetchGitHubActivity(siteConfig.githubUsername),
  ]);
  const contributions = externalContributions ?? [...ossContributions];

  const allArticles = getAllArticles();
  const articles = allArticles.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildProfilePageJsonLd()) }}
      />
      <SiteShell
        initialContributions={initialContributions}
        ossContributions={contributions}
        scalioPRStats={scalioPRStats}
        githubActivity={githubActivity}
        articles={articles}
        hasMoreArticles={allArticles.length > articles.length}
      />
    </>
  );
}
