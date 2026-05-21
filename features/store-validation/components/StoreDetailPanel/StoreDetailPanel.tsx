"use client";

import Image from "next/image";
import { Button } from "@/shared/components/ui/button";
import type { StoreDetailPanelProps } from "./StoreDetailPanel.types";
import { PLACEHOLDER_STORE_PHOTO_URL } from "@/shared/constants/store";

export function StoreDetailPanel({
  store,
  isApproving,
  isRejecting,
  onApprove,
  onReject,
  validationDocsSlot,
}: StoreDetailPanelProps) {
  const isBusy = isApproving || isRejecting;

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-start gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-surface">
          <Image
            src={store.photoUrl ?? PLACEHOLDER_STORE_PHOTO_URL}
            alt={store.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-foreground">{store.name}</h2>
          {store.tagline !== undefined && (
            <p className="mt-1 text-sm text-muted-foreground">{store.tagline}</p>
          )}
          <p className="mt-1 text-xs text-muted-foreground">{store.kind}</p>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
        <dt className="text-muted-foreground">Precio desde</dt>
        <dd className="font-medium text-foreground">
          ${(store.priceFromArs ?? 0).toLocaleString("es-AR")}
        </dd>
        <dt className="text-muted-foreground">Distancia</dt>
        <dd className="font-medium text-foreground">{store.distanceMeters}m</dd>
      </dl>

      {validationDocsSlot !== undefined ? (
        <section
          aria-labelledby="validation-docs-heading"
          className="flex flex-col gap-3"
          data-testid="validation-docs-section"
        >
          <h3
            id="validation-docs-heading"
            className="text-sm font-semibold uppercase tracking-wide text-muted-foreground"
          >
            Documentos de validación
          </h3>
          <div className="flex flex-col gap-3">{validationDocsSlot}</div>
        </section>
      ) : null}

      <div className="flex gap-3">
        <Button variant="default" disabled={isBusy} onClick={onApprove} aria-label="Aprobar tienda">
          Aprobar
        </Button>
        <Button
          variant="destructive"
          disabled={isBusy}
          onClick={onReject}
          aria-label="Rechazar tienda"
        >
          Rechazar
        </Button>
      </div>
    </div>
  );
}
