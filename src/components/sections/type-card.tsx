"use client";

import { useState } from "react";

type Props = {
  num: string;
  name: string;
  body: string;
};

// Click-to-expand classification card, mirroring the reference Identity page.
export default function TypeCard({ num, name, body }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <article
      className={`type-card${open ? " is-open" : ""}`}
      onClick={() => setOpen((v) => !v)}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen((v) => !v);
        }
      }}
    >
      <span className="num">{num}</span>
      <h3>{name}</h3>
      <div className="type-content" aria-hidden={!open}>
        <div className="type-content-inner">{body}</div>
      </div>
    </article>
  );
}
