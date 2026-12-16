"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import styles from "./archive-detail.module.css";

type ArchiveImagePreviewProps = Readonly<{
  children: ReactNode;
  src: string;
  alt: string;
  openLabel: string;
  dialogLabel: string;
  closeLabel: string;
}>;

export function ArchiveImagePreview({ children, src, alt, openLabel, dialogLabel, closeLabel }: ArchiveImagePreviewProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      {children}
      <button
        ref={triggerRef}
        type="button"
        className={styles.expandImage}
        aria-label={openLabel}
        aria-haspopup="dialog"
        onClick={() => {
          dialogRef.current?.showModal();
          setOpen(true);
        }}
      >
        <Maximize2 size={18} aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        className={styles.imagePreview}
        aria-label={dialogLabel}
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <form method="dialog"><button className="button-link button-secondary">{closeLabel}</button></form>
        {open && (
          <figure className={styles.previewPhoto}>
            <Image src={src} alt={alt} fill sizes="min(calc(100vw - 1.5rem), calc(100svh - 7rem), 56rem)" />
          </figure>
        )}
      </dialog>
    </>
  );
}
