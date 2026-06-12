import Image from "next/image";
import Link from "next/link";
import { Article } from "@/types/article";
import { Badge } from "@/components/atoms/Badge";
import { ArticleMeta } from "@/components/molecules/ArticleMeta";

interface ArticleCardProps {
  readonly article: Article;
  readonly priority?: boolean;
}

export function ArticleCard({ article, priority = false }: ArticleCardProps) {
  const articleUrl = `/articulos/${article.slug}`;

  return (
    <article className="article-card">
      <div className="article-card__image-wrapper">
        <Image
          src={article.imageUrl}
          alt={article.imageAlt}
          fill
          className="article-card__image"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
        />
      </div>

      <div className="article-card__body">
        <Badge label={article.category} />

        <h2 className="article-card__title">
          <Link href={articleUrl}>{article.title}</Link>
        </h2>

        <p className="article-card__description">{article.description}</p>

        <ArticleMeta author={article.author} readingTime={article.readingTime} />
      </div>
    </article>
  );
}