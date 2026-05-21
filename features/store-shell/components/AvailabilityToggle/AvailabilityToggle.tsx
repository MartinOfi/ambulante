"use client";

import { Lightbulb, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { LocationPublishingStatus } from "@/features/store-shell/hooks/useLocationPublishing";

const SCENE_OFF_URL = "/images/availability-toggle/scene-off.webp";
const SCENE_ON_URL = "/images/availability-toggle/scene-on.webp";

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

  const showGpsError = locationStatus === "error";

  return (
    <div
      className={cn(
        "flex w-full items-center justify-between gap-3 px-4 py-2.5",
        "bg-surface-elevated/95 backdrop-blur-md",
        "border-b border-foreground/[0.06]",
      )}
    >
      <div className="flex min-w-0 flex-col gap-0.5">
        <span
          className="truncate text-sm font-semibold text-foreground"
          data-testid="availability-status"
        >
          {isAvailable ? t("available") : t("unavailable")}
        </span>
        {showGpsError && (
          <span
            role="alert"
            className="inline-flex items-center gap-1 text-xs-tight font-medium text-destructive"
          >
            <span
              aria-hidden="true"
              className="inline-block size-1.5 rounded-full bg-destructive"
            />
            {t("gpsError")}
          </span>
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
          "relative h-12 w-28 shrink-0 overflow-hidden rounded-full",
          "transition-shadow duration-500 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2",
          isAvailable && "shadow-glow-success-md",
          disabled && "cursor-not-allowed opacity-50",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-out",
            isAvailable ? "opacity-0" : "opacity-100",
          )}
          style={{ backgroundImage: `url(${SCENE_OFF_URL})` }}
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-out",
            isAvailable ? "opacity-100" : "opacity-0",
          )}
          style={{ backgroundImage: `url(${SCENE_ON_URL})` }}
        />

        <span
          aria-hidden="true"
          className={cn(
            "absolute left-1 top-2 inline-flex size-8 items-center justify-center rounded-full",
            "transition-transform duration-500 ease-out",
            "shadow-[0_2px_6px_rgba(0,0,0,0.35)]",
            isAvailable ? "translate-x-[72px]" : "translate-x-0",
          )}
          style={{
            background: isAvailable
              ? "radial-gradient(circle at 35% 30%, hsl(0 0% 100%) 0%, hsl(33 100% 92%) 60%, hsl(33 70% 78%) 100%)"
              : "radial-gradient(circle at 35% 30%, hsl(220 12% 50%) 0%, hsl(220 18% 35%) 60%, hsl(220 22% 22%) 100%)",
            color: isAvailable ? "hsl(var(--brand-primary))" : "hsl(0 0% 100% / 0.95)",
            transition: "transform 500ms ease-out, background 500ms ease-out, color 500ms ease-out",
          }}
        >
          {isAvailable ? (
            <Lightbulb className="size-3.5" strokeWidth={2.25} />
          ) : (
            <Lock className="size-3.5" strokeWidth={2.5} />
          )}
        </span>
      </button>
    </div>
  );
}
