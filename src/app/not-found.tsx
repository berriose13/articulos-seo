import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada — 404",
  description: "Lo sentimos, la página que buscas no existe o ha sido movida.",
  robots: {
    index: false, // Don't index 404 pages
    follow: true,
  },
};

/**
 * Custom 404 page.
 * Renders when notFound() is called or a route doesn't exist.
 * Not indexed by Google (robots: noindex).
 */
export default function NotFound() {
  return (
    <div className="not-found-page">
      <div>
        <span className="not-found-page__code" aria-hidden="true">
          404
        </span>
        <h1 className="not-found-page__title">Página no encontrada</h1>
        <p className="not-found-page__description">
          Lo sentimos, el artículo o página que buscas no existe o ha sido
          movido.
        </p>
        <Link href="/" className="btn-primary">
          ← Volver al inicio
        </Link>
      </div>
    </div>
  );
}
