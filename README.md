# ArticulosSEO

Blog de artículos técnicos. Next.js 14 + TypeScript + React. Renderizado en servidor, optimizado para SEO.

---

## Cómo correr el proyecto

### Requisitos previos

- [Node.js](https://nodejs.org/) 18.17 o superior
- npm 9 o superior (viene incluido con Node.js)
- [Git](https://git-scm.com/)

### Pasos

1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/articulos-seo.git
cd articulos-seo
```

1. Instalar dependencias

```bash
npm install
```

1. (Opcional) Configurar variables de entorno

```bash
cp .env.example .env
```

1. Ejecutar en modo desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

**Scripts disponibles:**

```bash
npm run build    # Compilar para producción
npm run start    # Ejecutar servidor de producción
npm run lint     # Validar código con ESLint
```

---

## Decisiones técnicas

### Atomic Design

La interfaz fue estructurada siguiendo Atomic Design.

```text
components/
├── atoms
├── molecules
├── organisms
└── seo
```

**Atoms** — Componentes básicos reutilizables.
Ejemplos: Badge, Logo, ReadingTime, ShareButton, CopyButton

**Molecules** — Combinación de varios átomos para cumplir una función específica.
Ejemplos: ArticleMeta, Pagination, ShareModal, ArticleCard, ArticleContent

**Organisms** — Componentes más complejos construidos a partir de moléculas.
Ejemplos: Header, Footer

`seo/` (JsonLd.tsx) se mantiene fuera de esta clasificación porque genera datos estructurados, no interfaz visual.

Este enfoque mejora la reutilización, mantenibilidad y escalabilidad del proyecto.

### Next.js 14 con App Router

Server Components como base. No hay props drilling innecesario. Componentes renderizados en servidor por defecto, reduciendo JS en cliente.

### TypeScript 5

Tipado completo. Interfaz `Article` define la estructura de datos. Errores en compilación, no en producción.

### Estructura modular

```text
src/
├── app/              # Rutas, páginas, metadata
├── components/       # Componentes UI (Atomic Design)
├── lib/              # Lógica de datos (abstracción)
├── data/             # Mock data (artículos)
└── types/            # Interfaces TypeScript
```

La capa `lib/articles.ts` abstrae el origen de datos. Cambiar de mock data a BD/API sin tocar componentes.

### CSS vanilla

Mantenibilidad sobre abstracción. Sin dependencias innecesarias.

---

## Estrategia de renderizado (SSR)

### Home (`/`) — SSR

Se renderiza en cada request. Devuelve HTML con lista paginada de 6 artículos. Google recibe contenido completo.

### Detalle (`/articulos/[slug]`) — SSR

Se renderiza en cada request. Devuelve HTML con el artículo completo (título, contenido, imagen, autor, fecha). Sin JavaScript requerido para ver el contenido.

### Ventajas

- Google indexa en el primer crawl. Recibe HTML listo sin ejecutar JavaScript.
- Contenido siempre fresco. Cambios visibles inmediatamente.
- Core Web Vitals mejorados. Trabajo procesado en servidor, no en navegador.

### Implementación

- `generateMetadata()` genera metadata única por página
- Server Components renderean contenido
- `generateStaticParams()` genera rutas de artículos en build time
- `dynamic = "force-dynamic"` asegura SSR no SSG

---

## Consideraciones SEO

### Metadata dinámica

Cada página tiene `<title>`, `<meta description>`, Open Graph y Twitter Cards únicos. No genéricos.

```typescript
// Home
title: "ArticulosSEO — Tecnología, SEO y desarrollo web"

// Artículo
title: "Yape y Plin: Cómo Dos Apps Cambiaron los Pagos en Perú"
```

### HTML semántico

- `<header>`, `<article>`, `<footer>`, `<nav>` — estructura clara
- Un `<h1>` por página
- `<time>` con atributos datetime
- `<figure>` para imágenes principales
- ARIA labels donde sea necesario

### URLs amigables

Slugs descriptivos: `/articulos/yape-plin-pagos-digitales-peru`

No IDs numéricos.

### Datos estructurados (JSON-LD)

Schema.org Article en cada página de detalle. Información para rich snippets de Google.

### Paginación

Links reales `<a href="?page=2">`, no JavaScript. Indexables por Google.

### robots.txt

Generado en `src/app/robots.ts`. Permite indexación de contenido público.

### 404 personalizado

`not-found.tsx` devuelve HTTP 404 con página amigable. Google sabe que la página no existe.

### Performance

- `next/image` optimiza y redimensiona automáticamente
- `next/font` carga fuentes locales sin bloqueos
- Server Components reducen JS cliente
- `priority` en imágenes hero
- Prevención de layout shift (CLS)

### Accesibilidad

- Skip link funcional
- Imágenes con `alt` descriptivo
- Contraste de colores suficiente
- Navegación por teclado
- Roles ARIA donde es necesario

---

## Stack

- Next.js 14
- React 18
- TypeScript 5
- Node.js 18.17+
- CSS vanilla
- Inter + Merriweather (Google Fonts)
