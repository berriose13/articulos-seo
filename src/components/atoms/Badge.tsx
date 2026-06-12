interface BadgeProps {
  readonly label: string;
}

export function Badge({ label }: BadgeProps) {
  return (
    <span className="article-card__category" aria-label={`Categoría: ${label}`}>
      {label}
    </span>
  );
}