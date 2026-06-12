interface ArticleContentProps {
  readonly content: string;
}

export function ArticleContent({ content }: ArticleContentProps) {
  return (
    <div className="article-prose">
      {content.split("\n\n").map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}