"use client";

import { useState } from "react";
import { ShareButton } from "@/components/atoms/ShareButton";
import { CopyButton } from "@/components/atoms/CopyButton";

interface ShareModalProps {
  readonly title: string;
  readonly slug: string;
}

export function ShareModal({ title, slug }: ShareModalProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const url = `${process.env.NEXT_PUBLIC_SITE_URL}/articulos/${slug}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappText = encodeURIComponent(`${title} ${url}`);

  const shareLinks = [
    { label: "Twitter / X", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${whatsappText}` },
    { label: "Email", href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}` },
  ];

  return (
    <>
      <ShareButton onClick={() => setOpen(true)} />

      {open && (
        <dialog open className="share-modal-dialog" aria-labelledby="share-title" onCancel={() => setOpen(false)}>
          <div className="share-modal">
            <div className="share-modal__header">
              <p id="share-title">Compartir artículo</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar">✕</button>
            </div>

            <div className="share-modal__grid">
              {shareLinks.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="share-modal__option">
                  {label}
                </a>
              ))}
            </div>

            <div className="share-modal__copy">
              <span className="share-modal__url">{url}</span>
              <CopyButton copied={copied} onClick={handleCopy} />
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}