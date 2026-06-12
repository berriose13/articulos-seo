import {
  getAllArticles,
  getArticleBySlug,
  getPaginatedArticles,
  getRelatedArticles,
} from "@/data/articles";
import { Article } from "@/types/article";
export { formatDate, getSiteUrl } from "@/lib/utils";
/**
 * Fetches all articles sorted by publication date (newest first).
 * In a real project, replace this with a database query or API call.
 */
export async function fetchAllArticles(): Promise<Article[]> {
  // Simulate async data fetching (e.g., from a CMS or database)
  return getAllArticles();
}

/**
 * Fetches a single article by its URL slug.
 * Returns undefined if no article matches.
 */
export async function fetchArticleBySlug(slug: string): Promise<Article | undefined> {
  return getArticleBySlug(slug);
}

/**
 * Fetches a paginated list of articles.
 */
export async function fetchPaginatedArticles(page: number = 1, pageSize: number = 6) {
  return getPaginatedArticles(page, pageSize);
}

/**
 * Fetches articles related to a given slug,
 * based on shared category or tags.
 */
export async function fetchRelatedArticles(
  currentSlug: string,
  limit: number = 3
): Promise<Article[]> {
  return getRelatedArticles(currentSlug, limit);
}

/**
 * Returns all slugs for static path generation.
 */
export async function fetchAllSlugs(): Promise<string[]> {
  const articles = getAllArticles();
  return articles.map((a) => a.slug);
}