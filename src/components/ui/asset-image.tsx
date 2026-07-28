"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type AssetImageProps = ImageProps;

export default function AssetImage({ alt, className, fill, height, onError, style, width, ...props }: AssetImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`asset-image-fallback${fill ? " asset-image-fallback--fill" : ""}${className ? ` ${className}` : ""}`}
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
      className={`asset-image${className ? ` ${className}` : ""}`}
      fill={fill}
      height={height}
      width={width}
      style={style}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
