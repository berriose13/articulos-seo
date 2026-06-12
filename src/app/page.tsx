import type { Metadata } from "next";
import { fetchPaginatedArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/molecules/ArticleCard";
import { Pagination } from "@/components/molecules/Pagination";
import { WebSiteJsonLd } from "@/components/seo/JsonLd";

interface HomePageProps {
  readonly searchParams: { readonly page?: string };
}

export const metadata: Metadata = {
  title: "ArticulosSEO — Tecnología, SEO y desarrollo web en Perú",
  description:
    "Análisis práctico de tecnología, SEO y desarrollo web aplicado al ecosistema digital peruano. Casos reales de fintech, ecommerce y trabajo remoto.",
  alternates: {
    canonical: "/",
  },
};

/**
 * Home page — SSR by default in App Router.
 * Renders on the server on every request, ensuring fresh, fully-indexed HTML.
 */
export default async function HomePage({ searchParams }: HomePageProps) {
  const page = Math.max(1, Number.parseInt(searchParams.page ?? "1", 10));
  const { articles, total, totalPages, currentPage } =
    await fetchPaginatedArticles(page, 6);

  return (
    <>
      {/* JSON-LD: WebSite schema for Google */}
      <WebSiteJsonLd />

      {/* Hero Section */}
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="container">
          <p className="home-hero__eyebrow" aria-hidden="true">
            <span className="home-hero__eyebrow-dot" />{" "}
            Publicación técnica
          </p>
          <h1 className="home-hero__title" id="hero-title">
            Contenido que <em>posiciona</em> en Google
          </h1>
          <p className="home-hero__description">
            Artículos sobre el mercado
            peruano. Casos reales de ecommerce, fintech y trabajo remoto.
          </p>
        </div>
      </section>

      {/* Articles listing */}
      <section className="articles-section" aria-labelledby="articles-heading">
        <div className="container">
          <div className="articles-section__header">
            <h2 className="articles-section__title" id="articles-heading">
              Artículos recientes
            </h2>
            <p className="articles-section__count" aria-live="polite">
              Página {currentPage} de {totalPages} · {total} artículos
            </p>
          </div>

          <ul className="articles-grid" aria-label="Listado de artículos">
            {articles.map((article, index) => (
              <li key={article.id}>
                {/* Give priority loading to first 2 cards (above the fold) */}
                <ArticleCard article={article} priority={index < 2} />
              </li>
            ))}
          </ul>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            basePath="/"
          />
        </div>
      </section>
    </>
  );
}