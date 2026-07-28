"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type AssetImageProps = ImageProps;

export default function AssetImage({ alt, className, fill, height, onError, src, style, width, ...props }: AssetImageProps) {
  const [failed, setFailed] = useState(false);
  const assetName = typeof src === "string"
    ? src.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[^a-z0-9-]/gi, "-").toLowerCase()
    : undefined;
  const assetClassName = `${className ? `${className} ` : ""}${assetName ? `asset-${assetName}` : ""}`.trim();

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
      src={src}
      width={width}
      style={style}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
