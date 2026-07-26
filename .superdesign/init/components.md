# Shared UI primitives

## `src/components/ui/button.tsx` — Button

Reusable semantic button with default and outline variants.

```tsx
"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded border px-5 text-xs font-normal uppercase tracking-[0.12em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]",
        outline: "border-[var(--primary)] bg-transparent text-[var(--primary)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean; }

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";
export { Button, buttonVariants };
```

## `src/components/sections/concept-badge.tsx` — ConceptBadge

Small status marker for conceptual and simulated content.

```tsx
"use client";
import { useLang } from "@/hooks/use-lang";
import { t } from "@/lib/i18n";

export type ConceptVariant = "concept" | "simulated" | "conceptual";
const KEY_MAP: Record<ConceptVariant, string> = { concept: "sim.concept", simulated: "sim.simulated", conceptual: "sim.conceptual" };
const STYLE: Record<ConceptVariant, React.CSSProperties> = {
  concept: { color: "var(--orbit-blue)", borderColor: "var(--orbit-blue)" },
  simulated: { color: "var(--system-gray)", borderColor: "var(--hairline)" },
  conceptual: { color: "var(--graphite)", borderColor: "var(--graphite)" },
};
export default function ConceptBadge({ variant, inline }: { variant: ConceptVariant; inline?: boolean }) {
  const { lang } = useLang();
  return <span className="concept-badge" data-variant={variant} style={{ display: inline ? "inline-flex" : "inline-flex", alignItems: "center", gap: 6, padding: "2px 8px", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", border: "1px solid", fontFamily: "var(--font-inter)", fontWeight: 500, ...STYLE[variant] }}><span style={{ width: 5, height: 5, borderRadius: "50%", background: "currentColor" }} aria-hidden />{t(lang, KEY_MAP[variant])}</span>;
}
```
