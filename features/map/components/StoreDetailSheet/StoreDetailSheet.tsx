"use client";

import { useRef } from "react";
import { X, Clock } from "lucide-react";
import type { StoreDetailSheetProps } from "./StoreDetailSheet.types";
import { useFocusTrap } from "@/shared/hooks/useFocusTrap";
import { ProductImage } from "@/shared/components/ProductImage";
import { ProductRow } from "./ProductRow";

const NOOP = () => {};

export function StoreDetailSheet({
  store,
  products,
  isLoadingProducts,
  onDismiss,
  onAddToCart,
  quantitiesByProductId,
  onIncrement = NOOP,
  onDecrement = NOOP,
}: StoreDetailSheetProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useFocusTrap({ ref: containerRef, active: true, onEscape: onDismiss });

  return (
    <div
      ref={containerRef}
      className="absolute inset-x-0 bottom-0 z-20 flex flex-col rounded-t-sheet bg-surface-elevated shadow-sheet max-h-[85dvh] overflow-hidden pb-safe"
      role="dialog"
      aria-modal="true"
      aria-label={store.name}
    >
      <div className="relative shrink-0">
        <ProductImage
          src={store.photoUrl}
          alt={store.name}
          aspect="16/9"
          rounded="md"
          sizeClassName="w-full"
          sizes="100vw"
          priority
          className="rounded-none rounded-t-sheet"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface-elevated to-transparent"
        />

        <button
          type="button"
          aria-label="Cerrar detalle"
          onClick={onDismiss}
          className="absolute top-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-foreground/60 text-background backdrop-blur-md transition-colors hover:bg-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-6">
        <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-foreground">
          {store.name}
        </h2>
        {store.tagline !== undefined && (
          <p className="mt-1 text-sm text-muted leading-snug">{store.tagline}</p>
        )}

        {store.description !== undefined && store.description !== "" && (
          <p className="mt-3 text-sm leading-relaxed text-foreground/80">{store.description}</p>
        )}

        {store.hours !== undefined && store.hours !== "" && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-foreground/[0.04] px-2.5 py-1 text-xs text-muted">
            <Clock size={13} aria-hidden="true" />
            <span>{store.hours}</span>
          </div>
        )}

        <section className="mt-6" aria-label="Carta">
          <div className="mb-2 flex items-baseline justify-between">
            <h3 className="font-display text-base font-semibold text-foreground">Carta</h3>
            {!isLoadingProducts && products.length > 0 && (
              <span className="text-[11px] uppercase tracking-[0.08em] text-muted">
                {products.length} productos
              </span>
            )}
          </div>

          {isLoadingProducts ? (
            <div role="status" aria-label="Cargando productos" className="flex justify-center py-6">
              <span className="size-5 animate-spin rounded-full border-2 border-brand-primary border-t-transparent" />
            </div>
          ) : (
            <ul className="divide-y divide-foreground/[0.06]">
              {products.map((product) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  quantity={quantitiesByProductId?.[product.id] ?? 0}
                  onAdd={onAddToCart}
                  onIncrement={onIncrement}
                  onDecrement={onDecrement}
                />
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
