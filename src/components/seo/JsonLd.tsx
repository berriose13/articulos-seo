import { Article } from "@/types/article";
import { getSiteUrl } from "@/lib/articles";

interface ArticleJsonLdProps {
  readonly article: Article;
}

export function ArticleJsonLd({ article }: ArticleJsonLdProps) {
  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/articulos/${article.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: {
      "@type": "ImageObject",
      url: article.imageUrl,
      width: 1200,
      height: 630,
    },
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "ArticulosSEO",
      url: siteUrl,
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    url: articleUrl,
    keywords: article.tags.join(", "),
    articleSection: article.category,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function WebSiteJsonLd() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ArticulosSEO",
    url: siteUrl,
    description:
      "Artículos técnicos sobre Next.js, React, SEO y rendimiento web.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BreadcrumbJsonLd({
  articleTitle,
  articleSlug,
}: {
  readonly articleTitle: string;
  readonly articleSlug: string;
}) {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Artículos",
        item: `${siteUrl}/articulos`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: articleTitle,
        item: `${siteUrl}/articulos/${articleSlug}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}