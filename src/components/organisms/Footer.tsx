import Link from "next/link";
import { Logo } from "@/components/atoms/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <Logo variant="footer" />
            <p>
              Contenido técnico sobre desarrollo web, SEO y tecnología aplicada
              al ecosistema digital peruano.
            </p>
          </div>

          <div className="site-footer__col">
            <h3>Recursos</h3>
            <ul>
              <li>
                <Link href="/robots.txt" target="_blank" rel="noopener">
                  Robots.txt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {currentYear} ArticulosSEO. Prueba técnica Next.js + SEO.</p>
          <p>Construido con Next.js 14 App Router &amp; TypeScript.</p>
        </div>
      </div>
    </footer>
  );
}