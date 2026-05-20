"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, RefreshCcw, XCircle } from "lucide-react";
import { ORDER_STATUS, type OrderStatus } from "@/shared/constants/order";
import { formatClockTime, formatPrice, formatRelativeTime } from "@/shared/utils/format";
import { cn } from "@/shared/utils/cn";
import { ProductImage } from "@/shared/components/ProductImage";
import { OrderStatusTimeline, type TimelineStep } from "@/shared/components/OrderStatusTimeline";
import type { OrderTrackingProps } from "./OrderTracking.types";

const MAIN_FLOW_STEPS = [
  ORDER_STATUS.ENVIADO,
  ORDER_STATUS.RECIBIDO,
  ORDER_STATUS.ACEPTADO,
  ORDER_STATUS.EN_CAMINO,
  ORDER_STATUS.FINALIZADO,
] as const;

type MainFlowStatus = (typeof MAIN_FLOW_STEPS)[number];

const STEP_LABELS: Record<MainFlowStatus, string> = {
  [ORDER_STATUS.ENVIADO]: "Enviado",
  [ORDER_STATUS.RECIBIDO]: "Recibido",
  [ORDER_STATUS.ACEPTADO]: "Aceptado",
  [ORDER_STATUS.EN_CAMINO]: "En camino",
  [ORDER_STATUS.FINALIZADO]: "Finalizado",
};

const TERMINAL_LABELS: Partial<Record<OrderStatus, string>> = {
  [ORDER_STATUS.CANCELADO]: "Pedido cancelado",
  [ORDER_STATUS.RECHAZADO]: "Pedido rechazado",
  [ORDER_STATUS.EXPIRADO]: "Pedido expirado",
};

const TERMINAL_COPY: Partial<Record<OrderStatus, string>> = {
  [ORDER_STATUS.CANCELADO]: "Cancelaste este pedido. Podés hacer otro cuando quieras.",
  [ORDER_STATUS.RECHAZADO]: "La tienda no pudo aceptar tu pedido. Probá con otra cercana.",
  [ORDER_STATUS.EXPIRADO]: "La tienda no respondió a tiempo. Probá con otra disponible.",
  [ORDER_STATUS.FINALIZADO]: "¡Listo! Esperamos que lo hayas disfrutado.",
};

function buildSteps(order: OrderTrackingProps["order"]): ReadonlyArray<TimelineStep> {
  const status = order.status as OrderStatus;
  const currentIndex = MAIN_FLOW_STEPS.indexOf(status as MainFlowStatus);

  return MAIN_FLOW_STEPS.map((step, idx) => {
    let timestamp: string | undefined;
    if (idx === 0) timestamp = formatClockTime(order.createdAt);
    else if (idx <= currentIndex) timestamp = formatClockTime(order.updatedAt);
    return { key: step, label: STEP_LABELS[step], timestamp };
  });
}

function shortenId(id: string): string {
  return id.length <= 8 ? id.toUpperCase() : `${id.slice(0, 8).toUpperCase()}`;
}

export function OrderTracking({
  order,
  store,
  onConfirmOnTheWay,
  onCancel,
  isCancelling,
  isConfirmingOnTheWay,
}: OrderTrackingProps) {
  const status = order.status as OrderStatus;
  const isTerminal = status in TERMINAL_LABELS || status === ORDER_STATUS.FINALIZADO;
  const isTerminalError = status in TERMINAL_LABELS;
  const itemsTotal = order.items.reduce(
    (sum, item) => sum + item.productPriceArs * item.quantity,
    0,
  );
  const distinctCount = order.items.length;

  return (
    <main className="mx-auto flex max-w-lg flex-col gap-4 px-4 pt-3 pb-24">
      <Link
        href="/orders"
        className="inline-flex w-fit items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-foreground"
      >
        <ChevronLeft size={14} aria-hidden="true" />
        Mis pedidos
      </Link>

      <header
        data-testid="order-header"
        className={cn(
          "flex items-center gap-3 rounded-card bg-surface-elevated p-4",
          "ring-1 ring-foreground/[0.04] shadow-sheet",
          "motion-safe:animate-fade-up",
        )}
      >
        <ProductImage
          src={store?.photoUrl}
          alt={store?.name ?? "Tienda"}
          aspect="square"
          rounded="2xl"
          sizeClassName="size-14 shrink-0"
          sizes="56px"
        />
        <div className="min-w-0 flex flex-1 flex-col leading-tight">
          <p className="truncate text-base font-semibold tracking-tight text-foreground">
            {store?.name ?? "Tienda"}
          </p>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.08em] text-muted tabular-nums">
            #{shortenId(order.id)} · {formatRelativeTime(order.createdAt)}
          </p>
        </div>
      </header>

      <section
        data-testid="order-timeline"
        aria-label="Estado del pedido"
        className={cn(
          "rounded-card bg-surface-elevated p-5",
          "ring-1 ring-foreground/[0.04] shadow-sheet",
          "motion-safe:animate-fade-up motion-safe:[animation-delay:60ms]",
        )}
      >
        {isTerminalError ? (
          <TerminalCard status={status} />
        ) : (
          <OrderStatusTimeline
            steps={buildSteps(order)}
            currentKey={status}
            ariaLabel="Progreso del pedido"
          />
        )}
      </section>

      <section
        data-testid="order-items"
        aria-label="Items del pedido"
        className={cn(
          "rounded-card bg-surface-elevated p-5",
          "ring-1 ring-foreground/[0.04] shadow-sheet",
          "motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]",
        )}
      >
        <header className="mb-3 flex items-baseline justify-between">
          <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
            Tu pedido
          </h2>
          <span className="text-[11px] uppercase tracking-[0.08em] text-muted">
            {distinctCount} {distinctCount === 1 ? "producto" : "productos"}
          </span>
        </header>
        <ul className="divide-y divide-foreground/[0.06]">
          {order.items.map((item) => {
            const lineTotal = item.productPriceArs * item.quantity;
            return (
              <li
                key={item.productId}
                className="flex items-baseline justify-between gap-3 py-2.5 text-sm"
              >
                <span className="min-w-0 truncate">
                  <span className="font-semibold tabular-nums text-foreground">
                    {item.quantity}×
                  </span>{" "}
                  <span className="text-foreground/80">{item.productName}</span>
                </span>
                <span className="shrink-0 font-semibold tabular-nums text-foreground">
                  {formatPrice(lineTotal)}
                </span>
              </li>
            );
          })}
        </ul>
        {order.notes !== undefined && order.notes !== "" && (
          <p className="mt-3 rounded-md bg-foreground/[0.04] p-3 text-xs italic text-muted">
            «{order.notes}»
          </p>
        )}
        <div className="mt-4 flex items-center justify-between border-t border-foreground/[0.06] pt-3">
          <span className="text-[11px] uppercase tracking-[0.08em] text-muted">Total</span>
          <span className="text-xl font-bold tabular-nums text-foreground">
            {formatPrice(itemsTotal)}
          </span>
        </div>
      </section>

      {!isTerminal && (
        <div
          data-testid="order-actions"
          className={cn(
            "flex flex-col gap-2",
            "motion-safe:animate-fade-up motion-safe:[animation-delay:180ms]",
          )}
        >
          {status === ORDER_STATUS.ACEPTADO && (
            <button
              type="button"
              onClick={onConfirmOnTheWay}
              disabled={isConfirmingOnTheWay}
              className={cn(
                "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3",
                "bg-brand-primary text-sm font-semibold text-white",
                "shadow-fab ring-1 ring-inset ring-white/15",
                "transition-transform duration-150 ease-out",
                "hover:scale-[1.02] active:scale-[0.97]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
                "disabled:cursor-not-allowed disabled:opacity-60",
              )}
            >
              {isConfirmingOnTheWay ? "Confirmando…" : "Confirmar en camino"}
              {!isConfirmingOnTheWay && <ArrowRight size={16} aria-hidden="true" />}
            </button>
          )}

          {(status === ORDER_STATUS.ENVIADO || status === ORDER_STATUS.RECIBIDO) && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isCancelling}
              className={cn(
                "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-2.5",
                "border border-destructive/30 bg-transparent text-sm font-semibold text-destructive",
                "transition-colors duration-150 ease-out",
                "hover:bg-destructive/[0.06]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2",
                "disabled:cursor-not-allowed disabled:opacity-60",
              )}
            >
              {isCancelling ? "Cancelando…" : "Cancelar pedido"}
            </button>
          )}

          {status === ORDER_STATUS.EN_CAMINO && (
            <p
              role="status"
              className="rounded-2xl bg-success/10 px-4 py-3 text-sm font-medium text-success"
            >
              <span aria-hidden="true">●</span> La tienda te está esperando.
            </p>
          )}
        </div>
      )}

      {isTerminal && (
        <Link
          href="/"
          className={cn(
            "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3",
            "bg-foreground text-sm font-semibold text-background",
            "shadow-sm transition-transform duration-150 ease-out",
            "hover:scale-[1.02] active:scale-[0.97]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
            "motion-safe:animate-fade-up motion-safe:[animation-delay:180ms]",
          )}
        >
          <RefreshCcw size={16} aria-hidden="true" />
          Hacer otro pedido
        </Link>
      )}
    </main>
  );
}

function TerminalCard({ status }: { readonly status: OrderStatus }) {
  const label = TERMINAL_LABELS[status] ?? "Pedido finalizado";
  const copy = TERMINAL_COPY[status] ?? "";
  const isError = status !== ORDER_STATUS.FINALIZADO;

  return (
    <div data-testid={`step-${status}`} className="flex flex-col items-start gap-3">
      <span
        className={cn(
          "inline-flex size-12 items-center justify-center rounded-full",
          isError ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success",
        )}
        aria-hidden="true"
      >
        {isError ? <XCircle size={24} /> : <Check size={24} />}
      </span>
      <div className="flex flex-col gap-1">
        <p
          className={cn(
            "text-lg font-semibold tracking-tight",
            isError ? "text-destructive" : "text-foreground",
          )}
        >
          {label}
        </p>
        {copy !== "" && <p className="text-sm leading-relaxed text-muted">{copy}</p>}
      </div>
    </div>
  );
}
