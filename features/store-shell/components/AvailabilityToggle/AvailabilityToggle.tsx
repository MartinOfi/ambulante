"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { LocationPublishingStatus } from "@/features/store-shell/hooks/useLocationPublishing";

const LOCATION_STATUS_DOT: Record<LocationPublishingStatus, string> = {
  idle: "bg-foreground/30",
  publishing: "bg-success shadow-[0_0_8px_hsl(var(--success)/0.55)] motion-safe:animate-pulse",
  stale: "bg-yellow-500",
  error: "bg-destructive",
};

const LOCATION_STATUS_COLOR: Record<LocationPublishingStatus, string> = {
  idle: "text-muted",
  publishing: "text-success",
  stale: "text-yellow-600 dark:text-yellow-500",
  error: "text-destructive",
};

export interface AvailabilityToggleProps {
  readonly isAvailable: boolean;
  readonly locationStatus?: LocationPublishingStatus;
  readonly onToggle: () => void;
  readonly disabled?: boolean;
}

export function AvailabilityToggle({
  isAvailable,
  locationStatus = "idle",
  onToggle,
  disabled = false,
}: AvailabilityToggleProps) {
  const t = useTranslations("StoreShell.AvailabilityToggle");

  const locationLabel = locationStatus !== "idle" ? t(`locationStatus.${locationStatus}`) : "";
  const showLocation = locationLabel !== "";

  return (
    <div
      className={cn(
        "flex w-full items-center justify-between gap-3 px-4 py-2.5",
        "bg-surface-elevated/95 backdrop-blur-md",
        "border-b border-foreground/[0.06]",
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className={cn(
            "inline-block size-2 shrink-0 rounded-full",
            isAvailable
              ? "bg-success shadow-[0_0_8px_hsl(var(--success)/0.55)] motion-safe:animate-pulse"
              : "bg-foreground/30",
          )}
        />
        <span
          className="truncate text-sm font-semibold text-foreground"
          aria-hidden="true"
          data-testid="availability-status"
        >
          {isAvailable ? t("available") : t("unavailable")}
        </span>
        {showLocation && (
          <>
            <span aria-hidden="true" className="text-foreground/20">
              ·
            </span>
            <span
              aria-live="polite"
              className={cn(
                "inline-flex shrink-0 items-center gap-1 text-[11px] font-medium uppercase tracking-[0.06em]",
                LOCATION_STATUS_COLOR[locationStatus],
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block size-1.5 rounded-full",
                  LOCATION_STATUS_DOT[locationStatus],
                )}
              />
              {locationLabel}
            </span>
          </>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={isAvailable}
        aria-label={isAvailable ? t("ariaAvailable") : t("ariaUnavailable")}
        onClick={onToggle}
        disabled={disabled}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full",
          "transition-colors duration-200 ease-out",
          "ring-1 ring-inset",
          isAvailable
            ? "bg-success ring-success/30 shadow-[0_0_12px_hsl(var(--success)/0.35)]"
            : "bg-foreground/15 ring-foreground/10",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2",
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <span
          className={cn(
            "inline-block size-5 rounded-full bg-white shadow-sm",
            "transition-transform duration-200 ease-out",
            isAvailable ? "translate-x-[22px]" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  );
}
