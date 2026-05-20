export const PRODUCT_IMAGE_ASPECT = {
  square: "aspect-square",
  "4/3": "aspect-[4/3]",
  "16/9": "aspect-[16/9]",
} as const;

export type ProductImageAspect = keyof typeof PRODUCT_IMAGE_ASPECT;

export const PRODUCT_IMAGE_RADIUS = {
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  card: "rounded-card",
} as const;

export type ProductImageRadius = keyof typeof PRODUCT_IMAGE_RADIUS;

export interface ProductImageProps {
  readonly src?: string;
  readonly alt: string;
  readonly aspect?: ProductImageAspect;
  readonly rounded?: ProductImageRadius;
  readonly sizeClassName?: string;
  readonly sizes?: string;
  readonly priority?: boolean;
  readonly className?: string;
}
