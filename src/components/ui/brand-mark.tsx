import type { CSSProperties } from "react";
import { BRAND_ASSETS } from "@/lib/brand-assets";

type Props = {
  className?: string;
  kind: "symbol" | "wordmark";
  language?: "en" | "zh";
  label?: string;
};

export default function BrandMark({
  className,
  kind,
  language = "en",
  label,
}: Props) {
  const asset = kind === "symbol" ? BRAND_ASSETS.symbol : BRAND_ASSETS.wordmark[language];
  const style = {
    "--brand-mark-mask": `url(${asset.src})`,
    "--brand-mark-ratio": asset.aspectRatio,
  } as CSSProperties;

  return (
    <span
      className={`brand-mark brand-mark--${kind}${kind === "wordmark" ? ` brand-mark--${language}` : ""}${className ? ` ${className}` : ""}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={style}
    />
  );
}
