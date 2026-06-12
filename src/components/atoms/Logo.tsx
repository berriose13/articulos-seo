import Link from "next/link";

interface LogoProps {
  readonly variant?: "header" | "footer";
}

export function Logo({ variant = "header" }: LogoProps) {
  if (variant === "footer") {
    return (
      <h2>
        Articulos<span style={{ color: "var(--color-accent)" }}>SEO</span>
      </h2>
    );
  }

  return (
    <Link href="/" className="site-header__logo" aria-label="ArticulosSEO — Ir al inicio">
      Articulos<span className="site-header__logo-dot">SEO</span>
    </Link>
  );
}