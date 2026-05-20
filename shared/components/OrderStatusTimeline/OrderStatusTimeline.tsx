import { cn } from "@/shared/utils/cn";
import type { OrderStatusTimelineProps } from "./OrderStatusTimeline.types";

export function OrderStatusTimeline({
  steps,
  currentKey,
  isTerminalError = false,
  ariaLabel,
  className,
}: OrderStatusTimelineProps) {
  const currentIndex = steps.findIndex((step) => step.key === currentKey);

  return (
    <ol className={cn("relative flex flex-col gap-0", className)} aria-label={ariaLabel}>
      {steps.map((step, index) => {
        const isCurrent = step.key === currentKey;
        const isCompleted = currentIndex >= 0 && index < currentIndex;
        const isPending = !isCurrent && !isCompleted;
        const isLast = index === steps.length - 1;
        const showError = isTerminalError && isCurrent;

        return (
          <li
            key={step.key}
            data-testid={`step-${step.key}`}
            data-current={String(isCurrent)}
            data-completed={String(isCompleted)}
            className="relative grid grid-cols-[28px_1fr] items-start gap-3 pb-5 last:pb-0"
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute left-[13px] top-7 bottom-0 w-px",
                  isCompleted ? "bg-success/70" : "bg-foreground/10",
                  showError && "bg-destructive/40",
                )}
              />
            )}

            <span
              aria-hidden="true"
              className={cn(
                "relative z-10 mt-0.5 flex size-7 items-center justify-center rounded-full",
                "transition-colors",
                isCompleted && "bg-success text-background shadow-[0_0_0_3px_hsl(var(--surface))]",
                isCurrent &&
                  !showError &&
                  "bg-brand-primary text-background shadow-[0_0_12px_hsl(var(--brand-primary)/0.45)] motion-safe:animate-pulse",
                isCurrent &&
                  showError &&
                  "bg-destructive text-background shadow-[0_0_12px_hsl(var(--destructive)/0.45)]",
                isPending && "border border-foreground/15 bg-surface text-foreground/30",
              )}
            >
              {isCompleted && (
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-3"
                  aria-hidden="true"
                >
                  <path d="m2.5 6 2.5 2.5L9.5 3.5" />
                </svg>
              )}
              {(isCurrent || isPending) && (
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    isCurrent && "bg-background",
                    isPending && "bg-foreground/20",
                  )}
                />
              )}
            </span>

            <div className="flex min-w-0 flex-col gap-0.5 pt-0.5">
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className={cn(
                    "text-sm leading-tight",
                    isCurrent && "font-semibold text-foreground",
                    isCompleted && "font-medium text-foreground/80",
                    isPending && "text-foreground/40",
                    showError && "font-semibold text-destructive",
                  )}
                >
                  {step.label}
                </span>
                {step.timestamp !== undefined && (
                  <span
                    className={cn(
                      "shrink-0 text-[11px] uppercase tracking-[0.06em] tabular-nums",
                      isCurrent && "text-brand",
                      isCompleted && "text-foreground/50",
                      isPending && "text-foreground/30",
                      showError && "text-destructive",
                    )}
                  >
                    {step.timestamp}
                  </span>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
