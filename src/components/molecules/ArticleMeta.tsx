import { ReadingTime } from "@/components/atoms/ReadingTime";

interface ArticleMetaProps {
  readonly author: string;
  readonly readingTime: number;
}

export function ArticleMeta({ author, readingTime }: ArticleMetaProps) {
  return (
    <div className="article-card__meta">
      <span className="article-card__author">
        <span className="sr-only">Autor: </span>
        {author}
      </span>
      <ReadingTime minutes={readingTime} />
    </div>
  );
}