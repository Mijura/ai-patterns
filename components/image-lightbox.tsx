"use client";

import { useEffect, useRef, useState } from "react";

type Opened = { src: string; alt: string };

// The largest candidate in a srcset, so the enlarged image stays sharp.
function largestSource(img: HTMLImageElement) {
  const candidates = img.srcset
    .split(",")
    .map((entry) => entry.trim().split(/\s+/)[0])
    .filter(Boolean);
  return candidates.at(-1) ?? img.currentSrc ?? img.src;
}

export function ImageLightbox() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState<Opened | null>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      // Images inside links and buttons keep their own action.
      if (target.closest("a, button, dialog")) return;
      setOpened({ src: largestSource(target), alt: target.alt });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (opened && dialog && !dialog.open) dialog.showModal();
  }, [opened]);

  function close() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={opened?.alt || "Image"}
      onClose={() => setOpened(null)}
      onClick={(event) => {
        // A click on the backdrop, outside the image, closes the viewer.
        if (event.target === event.currentTarget) close();
      }}
      className="image-lightbox"
    >
      {opened ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={opened.src} alt={opened.alt} />
          <button
            type="button"
            onClick={close}
            aria-label="Close image"
            className="image-lightbox-close"
          >
            ×
          </button>
        </>
      ) : null}
    </dialog>
  );
}
