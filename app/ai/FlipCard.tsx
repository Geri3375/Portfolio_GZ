"use client";

import { useRef, useState, type ReactNode } from "react";

export function FlipCard({ title, front, children }: {
  title: string;
  front: ReactNode;
  children: ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);
  const pointer = useRef("");

  return (
    <button
      type="button"
      className="workflow-card"
      aria-label={title}
      aria-expanded={flipped}
      onPointerEnter={event => { if (event.pointerType === "mouse") setFlipped(true); }}
      onPointerLeave={event => { if (event.pointerType === "mouse") setFlipped(false); }}
      onPointerDown={event => { pointer.current = event.pointerType; }}
      onClick={event => {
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
