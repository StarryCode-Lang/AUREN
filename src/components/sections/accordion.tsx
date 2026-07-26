"use client";

import { useState } from "react";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";

type Row = { label: string; value: string };

type Props = {
  kind: string;
  name: string;
  base: Row[];
  extended: Row[];
};

// Click-to-expand vehicle card, mirroring the reference Transit page: the
// whole card is clickable, the extended rows live in a max-height-transition
// block, and the footer label flips between + EXPAND and − COLLAPSE.
export default function Accordion({ kind, name, base, extended }: Props) {
  const [open, setOpen] = useState(false);
  const { lang } = useLang();

  return (
    <article
      className={`vehicle-card${open ? " is-open" : ""}`}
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
      <span className="vc-kind">{kind}</span>
      <h3>{name}</h3>
      <div className="spec-rows">
        {base.map((r) => (
          <div className="spec-row" key={r.label}>
            <span className="label">{r.label}</span>
            <span className="value">{r.value}</span>
          </div>
        ))}
      </div>
      <div className="fleet-acc" aria-hidden={!open}>
        <div className="fleet-acc-inner">
          <div className="spec-rows">
            {extended.map((r) => (
              <div className="spec-row" key={r.label}>
                <span className="label">{r.label}</span>
                <span className="value">{r.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="expand-label" aria-hidden="true">
        {open ? `− ${t(lang, "ui.collapse")}` : `+ ${t(lang, "ui.expand")}`}
      </div>
    </article>
  );
}
