import type { MetadataRoute } from "next";
import { articleOgPath } from "@/lib/articleOgImage";
import { getArticleLastModified, getPublishedArticles } from "@/lib/articles";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export default function articlesSitemap(): MetadataRoute.Sitemap {
  return getPublishedArticles().flatMap((article) => {
    const localUrl = new URL(`/articles/${article.slug}`, siteUrl).toString();
    const canonicalUrl = new URL(article.canonical ?? localUrl, siteUrl).toString();

    // Do not list alternate representations or pages canonicalized elsewhere.
    if (canonicalUrl !== localUrl) return [];
    const images = [new URL(articleOgPath(article.slug), siteUrl).toString()];
    if (article.cover) {
      images.push(new URL(article.cover, siteUrl).toString());
    }

    return [
      {
        url: canonicalUrl,
        lastModified: getArticleLastModified(article),
        images,
      },
    ];
  });
}
