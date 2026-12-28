import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/portfolio";
import { articlesIndexOgPath } from "@/lib/articleOgImage";
import { getArticleLastModified, getPublishedArticles } from "@/lib/articles";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export default function sitemap(): MetadataRoute.Sitemap {
  const latestArticle = getPublishedArticles()
    .map(getArticleLastModified)
    .reduce<Date | undefined>(
      (latest, date) => !latest || date > latest ? date : latest,
      undefined,
    );
  const profileUpdated = new Date(siteConfig.updatedAt);
  // The homepage also lists recent articles.
  const homepageUpdated = latestArticle && latestArticle > profileUpdated
    ? latestArticle
    : profileUpdated;

  // Only canonical, indexable HTML pages belong here. The article sitemap is
  // advertised separately in robots.txt; agent files have their own discovery links.
  return [
    {
      url: new URL("/", siteUrl).toString(),
      lastModified: homepageUpdated,
      images: [new URL("/og.jpg", siteUrl).toString()],
    },
    {
      url: `${siteUrl}/go`,
    },
    {
      url: `${siteUrl}/articles`,
      lastModified: latestArticle,
      images: [new URL(articlesIndexOgPath, siteUrl).toString()],
    },
  ];
}
