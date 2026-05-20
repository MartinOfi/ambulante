"use client";

import { Minus, Plus } from "lucide-react";
import type { Product } from "@/shared/schemas/product";
import { formatPrice } from "@/shared/utils/format";
import { ProductImage } from "@/shared/components/ProductImage";
import { cn } from "@/shared/utils/cn";

export interface ProductRowProps {
  readonly product: Product;
  readonly quantity: number;
  readonly onAdd: (product: Product) => void;
  readonly onIncrement: (productId: string) => void;
  readonly onDecrement: (productId: string) => void;
}

const ADD_BUTTON = cn(
  "inline-flex size-10 items-center justify-center rounded-full",
  "bg-brand-primary text-white",
  "shadow-fab ring-1 ring-inset ring-white/15",
  "transition-transform duration-150 ease-out",
  "hover:scale-[1.05] active:scale-[0.92]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated",
  "motion-safe:animate-fade-up",
);

const STEPPER_WRAPPER = cn(
  "inline-flex h-10 items-center gap-0.5 rounded-full",
  "bg-brand-primary text-white px-1",
  "shadow-fab ring-1 ring-inset ring-white/15",
  "motion-safe:animate-fade-up",
);

const STEPPER_BUTTON = cn(
  "inline-flex size-8 items-center justify-center rounded-full text-white",
  "transition-transform duration-150 ease-out",
  "active:scale-[0.88] hover:bg-white/15",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-brand-primary",
);

export function ProductRow({
  product,
  quantity,
  onAdd,
  onIncrement,
  onDecrement,
}: ProductRowProps) {
  const isInCart = quantity > 0;

  return (
    <li className="grid grid-cols-[56px_1fr_auto] items-center gap-3 py-3">
      <ProductImage
        src={product.photoUrl}
        alt={product.name}
        aspect="square"
        rounded="xl"
        sizeClassName="size-14"
        sizes="56px"
      />

      <div className="min-w-0 flex flex-col gap-0.5">
        <p className="truncate text-sm font-semibold leading-tight text-foreground">
          {product.name}
        </p>
        {product.description !== undefined && product.description !== "" && (
          <p className="line-clamp-1 text-xs text-muted leading-snug">{product.description}</p>
        )}
        <p className="mt-0.5 text-sm font-bold tabular-nums leading-none text-brand">
          {formatPrice(product.priceArs)}
        </p>
      </div>

      <div className="flex shrink-0 items-center justify-end">
        {!product.isAvailable ? (
          <span className="text-xs font-semibold text-destructive">Sin stock</span>
        ) : isInCart ? (
          <div className={STEPPER_WRAPPER} role="group" aria-label={`Cantidad de ${product.name}`}>
            <button
              type="button"
              aria-label={`Disminuir cantidad de ${product.name}`}
              onClick={() => onDecrement(product.id)}
              className={STEPPER_BUTTON}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <span
              key={quantity}
              aria-live="polite"
              className="min-w-5 text-center text-sm font-bold tabular-nums motion-safe:animate-fade-up"
            >
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Aumentar cantidad de ${product.name}`}
              onClick={() => onIncrement(product.id)}
              className={STEPPER_BUTTON}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            aria-label={`Agregar ${product.name}`}
            onClick={() => onAdd(product)}
            className={ADD_BUTTON}
          >
            <Plus size={20} aria-hidden="true" />
          </button>
        )}
      </div>
    </li>
  );
}
