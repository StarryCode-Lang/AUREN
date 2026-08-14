"use client";
import { useLang } from "@/components/providers/language-provider";
import { t } from "@/lib/i18n";

export type ConceptVariant = "concept" | "simulated" | "conceptual";

const KEY_MAP: Record<ConceptVariant, string> = {
  concept: "sim.concept",
  simulated: "sim.simulated",
  conceptual: "sim.conceptual",
};

const STYLE: Record<ConceptVariant, React.CSSProperties> = {
  concept: { color: "var(--orbit-blue)", borderColor: "var(--orbit-blue)" },
  simulated: { color: "var(--system-gray)", borderColor: "var(--hairline)" },
  conceptual: { color: "var(--graphite)", borderColor: "var(--graphite)" },
};

export default function ConceptBadge({ variant, inline }: { variant: ConceptVariant; inline?: boolean }) {
  const { lang } = useLang();
  return (
    <span
      className="concept-badge"
      data-variant={variant}
      style={{
        display: inline ? "inline-flex" : "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "2px 8px",
        fontSize: 10,
        letterSpacing: "0.15em",
        textTransform: "uppercase",
        border: "1px solid",
        fontFamily: "var(--font-inter)",
        fontWeight: 500,
        ...STYLE[variant],
      }}
    >
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "currentColor" }} aria-hidden />
      {t(lang, KEY_MAP[variant])}
    </span>
  );
}
