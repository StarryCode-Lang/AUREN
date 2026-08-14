"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/providers/theme-provider";

type AssetImageProps = ImageProps & {
  nightSrc?: ImageProps["src"];
};

export default function AssetImage({ alt, className, fill, height, nightSrc, onError, src, style, width, ...props }: AssetImageProps) {
  const { resolvedTheme } = useTheme();
  const [failed, setFailed] = useState(false);
  const activeSrc = resolvedTheme === "night" && nightSrc ? nightSrc : src;
  const assetName = typeof src === "string"
    ? src.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^a-z0-9-]/gi, "-").toLowerCase()
    : undefined;
  const assetClassName = `${className ? `${className} ` : ""}${assetName ? `asset-${assetName}` : ""}`.trim();

  useEffect(() => setFailed(false), [activeSrc]);

  if (failed) {
    return (
      <span
        className={`asset-image-fallback${fill ? " asset-image-fallback--fill" : ""}${assetClassName ? ` ${assetClassName}` : ""}`}
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        style={fill ? style : { ...style, width, height }}
      >
        <span aria-hidden="true" />
      </span>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={`asset-image${assetClassName ? ` ${assetClassName}` : ""}`}
      fill={fill}
      height={height}
      src={activeSrc}
      width={width}
      style={style}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
