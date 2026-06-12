interface ReadingTimeProps {
  readonly minutes: number;
}

export function ReadingTime({ minutes }: ReadingTimeProps) {
  return (
    <span
      className="article-card__reading-time"
      aria-label={`Tiempo de lectura: ${minutes} minutos`}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12,6 12,12 16,14" />
      </svg>
      {minutes} min
    </span>
  );
}