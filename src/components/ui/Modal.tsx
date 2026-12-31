"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { useTranslations } from "next-intl";

type ModalProps = {
  open: boolean;
  // Called for the close button, the Escape key and a click outside the modal.
  onClose: () => void;
  title: string;
  children: ReactNode;
};

// A bottom sheet on phones, a centred dialog on wider screens.
// The enter and leave animation is in src/styles/modal.css.
const DIALOG =
  "ui-modal mx-0 mt-auto mb-0 w-full max-w-full overflow-y-auto rounded-t-lg border border-line " +
  "bg-surface text-star-soft shadow-raised sm:m-auto sm:max-w-reading sm:rounded-lg";

const CLOSE_BUTTON =
  "-mt-2 -mr-2 grid size-11 shrink-0 place-content-center rounded-pill text-star-muted transition " +
  "hover:bg-raised hover:text-star";

export function Modal({ open, onClose, title, children }: ModalProps) {
  const t = useTranslations("Common");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // The native <dialog> keeps focus inside, closes on Escape and dims the page behind it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Next.js keeps a page it has navigated away from, hidden. A dialog left open there would still
  // cover the next page and stop it from scrolling, so the dialog closes when its page is hidden.
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={DIALOG}
      onClose={onClose}
      // The dialog has no padding of its own, so a click that lands on it is a click on the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="grid gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-xl">
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label={t("close")} className={CLOSE_BUTTON}>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 fill-none stroke-current">
              <path d="M5 5l10 10M15 5L5 15" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
