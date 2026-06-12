import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  fetchArticleBySlug,
  fetchAllSlugs,
  fetchRelatedArticles,
  formatDate,
  getSiteUrl,
} from "@/lib/articles";
import { ArticleContent } from "@/components/molecules/ArticleContent";
import { ArticleCard } from "@/components/molecules/ArticleCard";
import { ShareModal } from "@/components/molecules/ShareModal";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";

interface ArticlePageProps {
  readonly params: Readonly<{ slug: string }>;
}

/**
 * Forces SSR on every request.
 * Ensures content is always fresh and fully rendered server-side for Googlebot.
 */
export const dynamic = "force-dynamic";

/**
 * Generates static paths for all articles at build time.
 * Combined with force-dynamic this ensures all pages are crawlable by Google.
 */
export async function generateStaticParams() {
  const slugs = await fetchAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

/**
 * Generates dynamic metadata per article for SEO.
 * Sets unique <title>, <meta description>, Open Graph and Twitter tags.
 */
export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const article = await fetchArticleBySlug(params.slug);

  if (!article) {
    return {
      title: "Artículo no encontrado",
      description: "El artículo que buscas no existe.",
    };
  }

  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/articulos/${article.slug}`;

  return {
    title: article.title,
    description: article.description,
    keywords: article.tags,
    authors: [{ name: article.author }],
    alternates: {
      canonical: `/articulos/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: canonicalUrl,
      siteName: "ArticulosSEO",
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      tags: article.tags,
      images: [
        {
          url: article.imageUrl,
          width: 1200,
          height: 630,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.imageUrl],
    },
  };
}

/**
 * Article detail page — SSR Server Component.
 * Renders fully on the server: content, metadata, JSON-LD, all in initial HTML.
 * Googlebot receives the complete page without executing JavaScript.
 */
export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await fetchArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = await fetchRelatedArticles(article.slug, 3);

  return (
    <>
      {/* JSON-LD structured data — injected in <head> */}
      <ArticleJsonLd article={article} />
      <BreadcrumbJsonLd
        articleTitle={article.title}
        articleSlug={article.slug}
      />

      {/* Article content */}
      <article>
        <div className="article-detail">
          {/* Breadcrumb navigation — semantic + JSON-LD */}
          <nav
            className="article-detail__breadcrumb"
            aria-label="Ruta de navegación"
          >
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{article.title}</span>
          </nav>

          {/* Article header */}
          <header className="article-detail__header">
            <span
              className="article-detail__category"
              aria-label={`Categoría: ${article.category}`}
            >
              {article.category}
            </span>

            {/* h1 — unique per page, contains the main keyword */}
            <h1 className="article-detail__title">{article.title}</h1>

            <p className="article-detail__description">{article.description}</p>

            {/* Article metadata */}
            <div
              className="article-detail__meta"
              aria-label="Información del artículo"
            >
              <span>
                Por{" "}
                <span className="article-detail__meta-author">
                  {article.author}
                </span>
              </span>
              <span className="article-detail__meta-sep" aria-hidden="true">
                ·
              </span>
              <time
                dateTime={article.publishedAt}
                aria-label={`Publicado el ${formatDate(article.publishedAt)}`}
              >
                {formatDate(article.publishedAt)}
              </time>
              <span className="article-detail__meta-sep" aria-hidden="true">
                ·
              </span>
              <span
                aria-label={`Tiempo de lectura: ${article.readingTime} minutos`}
              >
                {article.readingTime} min de lectura
              </span>
            <ShareModal title={article.title} slug={article.slug} />
            </div>
          </header>

          {/* Cover image — priority:true improves LCP */}
          <figure className="article-detail__cover">
            <Image
              src={article.imageUrl}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 800px"
              className="article-card__image"
            />
          </figure>

          {/* Article body — server-rendered prose */}
          <ArticleContent content={article.content} />

          {/* Tags */}
          <footer>
            <ul className="article-tags" aria-label="Etiquetas del artículo">
              {article.tags.map((tag: string) => (
                <li key={tag}>
                  <span className="article-tag">{tag}</span>
                </li>
              ))}
            </ul>
          </footer>
        </div>

        {relatedArticles.length > 0 && (
          <aside className="related-articles" aria-labelledby="related-heading">
            <h2 className="related-articles__title" id="related-heading">
              Artículos relacionados
            </h2>
            <ul
              className="related-articles__grid"
              aria-label="Lista de artículos relacionados"
            >
              {relatedArticles.map((related) => (
                <li key={related.id}>
                  <ArticleCard article={related} />
                </li>
              ))}
            </ul>
          </aside>
        )}
      </article>
    </>
  );
}