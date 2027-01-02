"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function FlipCard({ title, front, children, previewOnLoad = false }: {
  title: string;
  front: ReactNode;
  children: ReactNode;
  previewOnLoad?: boolean;
}) {
  const [flipped, setFlipped] = useState(false);
  const [preview, setPreview] = useState(previewOnLoad);
  const pointer = useRef("");

  useEffect(() => {
    if (!preview || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveal = window.setTimeout(() => setFlipped(true), 800);
    const reset = window.setTimeout(() => {
      setFlipped(false);
      setPreview(false);
    }, 2400);
    return () => {
      window.clearTimeout(reveal);
      window.clearTimeout(reset);
    };
  }, [preview]);

  return (
    <button
      type="button"
      className="workflow-card"
      aria-label={title}
      aria-expanded={flipped}
      onPointerEnter={event => {
        if (event.pointerType === "mouse") {
          setPreview(false);
          setFlipped(true);
        }
      }}
      onPointerLeave={event => { if (event.pointerType === "mouse") setFlipped(false); }}
      onPointerDown={event => {
        pointer.current = event.pointerType;
        setPreview(false);
      }}
      onFocus={() => setPreview(false)}
      onClick={event => {
        setPreview(false);
        if (event.detail === 0 || pointer.current !== "mouse") setFlipped(value => !value);
      }}
      onBlur={() => setFlipped(false)}
      onKeyDown={event => { if (event.key === "Escape") setFlipped(false); }}
    >
      <span className="workflow-turn">
        <span aria-hidden={flipped}>{front}</span>
        <span aria-hidden={!flipped}>{children}</span>
      </span>
    </button>
  );
}
