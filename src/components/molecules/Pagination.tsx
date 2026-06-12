import Link from "next/link";

interface PaginationProps {
  readonly currentPage: number;
  readonly totalPages: number;
  readonly basePath: string;
}

export function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const buildUrl = (page: number) =>
    page === 1 ? basePath : `${basePath}?page=${page}`;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginación de artículos" className="pagination">
      {currentPage > 1 ? (
        <Link href={buildUrl(currentPage - 1)} className="pagination__btn" aria-label="Página anterior" rel="prev">
          ← Anterior
        </Link>
      ) : (
        <span className="pagination__btn" aria-disabled="true">← Anterior</span>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={buildUrl(page)}
          className="pagination__btn"
          aria-current={page === currentPage ? "page" : undefined}
          aria-label={`Página ${page}${page === currentPage ? " (actual)" : ""}`}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages ? (
        <Link href={buildUrl(currentPage + 1)} className="pagination__btn" aria-label="Página siguiente" rel="next">
          Siguiente →
        </Link>
      ) : (
        <span className="pagination__btn" aria-disabled="true">Siguiente →</span>
      )}
    </nav>
  );
}