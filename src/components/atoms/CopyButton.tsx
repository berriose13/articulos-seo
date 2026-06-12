interface CopyButtonProps {
  readonly copied: boolean;
  readonly onClick: () => void;
}

export function CopyButton({ copied, onClick }: CopyButtonProps) {
  return (
    <button type="button" onClick={onClick} aria-label="Copiar enlace">
      {copied ? "✓ Copiado" : "Copiar"}
    </button>
  );
}