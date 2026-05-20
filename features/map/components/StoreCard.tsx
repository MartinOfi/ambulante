"use client";

import { ChevronRight } from "lucide-react";
import type { Store } from "@/shared/types/store";
import { formatDistance, formatPrice } from "@/shared/utils/format";
import { ProductImage } from "@/shared/components/ProductImage";
import { cn } from "@/shared/utils/cn";

interface StoreCardProps {
  readonly store: Store;
  readonly onClick?: (id: string) => void;
}

export function StoreCard({ store, onClick }: StoreCardProps) {
  const isOpen = store.status === "open";
  const hasPrice = store.priceFromArs !== undefined;

  return (
    <button
      type="button"
      onClick={() => onClick?.(store.id)}
      className={cn(
        "group flex w-full items-center gap-3 rounded-card bg-surface-elevated p-3 text-left",
        "ring-1 ring-foreground/[0.04] shadow-sheet",
        "transition-all duration-200 ease-out",
        "hover:-translate-y-[1px] hover:ring-foreground/10",
        "active:scale-[0.98]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
      )}
    >
      <ProductImage
        src={store.photoUrl}
        alt={store.name}
        aspect="square"
        rounded="2xl"
        sizeClassName="size-16 shrink-0"
        sizes="64px"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="truncate text-base font-semibold leading-tight text-foreground">
          {store.name}
        </p>
        {store.tagline !== undefined && (
          <p className="truncate text-xs text-muted leading-snug">{store.tagline}</p>
        )}

        <div className="mt-1.5 flex items-center gap-1.5 text-xs-tight font-medium leading-none">
          {isOpen && (
            <>
              <span
                className="inline-flex items-center gap-1 text-success"
                aria-label="Abierto ahora"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 rounded-full bg-success",
                    "shadow-[0_0_8px_hsl(var(--success)/0.55)]",
                    "motion-safe:animate-pulse",
                  )}
                />
                <span className="font-semibold">Abierto</span>
              </span>
              <Dot />
            </>
          )}
          <span className="tabular-nums text-muted">{formatDistance(store.distanceMeters)}</span>
          {hasPrice && (
            <>
              <Dot />
              <span className="tabular-nums font-semibold text-brand">
                {formatPrice(store.priceFromArs!)}
              </span>
            </>
          )}
        </div>
      </div>

      <ChevronRight
        className="size-5 shrink-0 self-center text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
        aria-hidden="true"
      />
    </button>
  );
}

function Dot() {
  return (
    <span aria-hidden="true" className="text-foreground/20">
      ·
    </span>
  );
}
