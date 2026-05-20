"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/shared/utils/cn";
import {
  PRODUCT_IMAGE_ASPECT,
  PRODUCT_IMAGE_RADIUS,
  type ProductImageProps,
} from "./ProductImage.types";

const PLACEHOLDER_ICON = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="size-1/2 max-w-10 max-h-10"
  >
    <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
    <path d="M9 21V12h6v9" />
  </svg>
);

export function ProductImage({
  src,
  alt,
  aspect = "square",
  rounded = "lg",
  sizeClassName,
  sizes,
  priority = false,
  className,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = src === undefined || src === "" || hasError;

  return (
    <div
      className={cn(
        "relative overflow-hidden isolate",
        "bg-gradient-to-br from-foreground/[0.04] via-transparent to-brand-primary/[0.06]",
        "ring-1 ring-foreground/[0.04]",
        PRODUCT_IMAGE_ASPECT[aspect],
        PRODUCT_IMAGE_RADIUS[rounded],
        sizeClassName,
        className,
      )}
      data-testid="product-image-frame"
    >
      {showPlaceholder ? (
        <div
          role="img"
          aria-label={alt}
          data-testid="product-image-placeholder"
          className="absolute inset-0 grid place-items-center text-foreground/30"
        >
          {PLACEHOLDER_ICON}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(max-width: 640px) 80px, 96px"}
          priority={priority}
          className="object-cover"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
}
