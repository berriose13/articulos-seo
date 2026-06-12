import Link from "next/link";
import { Logo } from "@/components/atoms/Logo";

export function Header() {
  return (
    <header className="site-header" role="banner">
      <div className="container site-header__inner">
        <Logo variant="header" />
        <nav className="site-header__nav" aria-label="Navegación principal">
          <Link href="/">Inicio</Link>
        </nav>
      </div>
    </header>
  );
}