interface ShareButtonProps {
  readonly onClick: () => void;
}

export function ShareButton({ onClick }: ShareButtonProps) {
  return (
    <button type="button" onClick={onClick} className="btn-share">
      Compartir
    </button>
  );
}