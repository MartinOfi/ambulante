"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/shared/utils/cn";

import styles from "./BottomNav.module.css";
import type { BottomNavProps } from "./BottomNav.types";

function isItemActive(activePath: string, href: string): boolean {
  return activePath === href || activePath.startsWith(`${href}/`);
}

/** SSR-safe layout effect — Next.js renders on the server where `window` is undefined. */
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function BottomNav({ items, activePath, ariaLabel }: BottomNavProps) {
  const labelRefs = useRef<Map<string, HTMLElement | null>>(new Map());
  const [lineWidths, setLineWidths] = useState<Record<string, number>>({});

  useIsomorphicLayoutEffect(() => {
    const next: Record<string, number> = {};
    for (const item of items) {
      if (!isItemActive(activePath, item.href)) continue;
      const el = labelRefs.current.get(item.key);
      if (el) next[item.key] = el.offsetWidth;
    }
    setLineWidths(next);
  }, [activePath, items]);

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30",
        "border-t border-border bg-surface-elevated/95 backdrop-blur-md",
        "shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.18)]",
        "pb-safe",
      )}
    >
      <ul className="mx-auto flex h-16 max-w-2xl items-stretch">
        {items.map((item) => {
          const isActive = isItemActive(activePath, item.href);
          const Icon = item.icon;
          const lineWidth = lineWidths[item.key] ?? 0;
          return (
            <li key={item.key} className="flex-1">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                style={{ "--bn-line-width": `${lineWidth}px` } as React.CSSProperties}
                className={cn(
                  styles.item,
                  "group relative flex h-full min-h-[44px] w-full flex-col items-center justify-center gap-1",
                  "transition-colors duration-150",
                  isActive ? "text-brand" : "text-muted hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset",
                )}
              >
                <span
                  className={cn("leading-none", isActive && "animate-icon-bounce")}
                  aria-hidden="true"
                >
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <span
                  ref={(el) => {
                    labelRefs.current.set(item.key, el);
                  }}
                  className={cn(
                    "text-[11px] font-medium leading-none tracking-[0.01em]",
                    isActive && "font-semibold",
                  )}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
