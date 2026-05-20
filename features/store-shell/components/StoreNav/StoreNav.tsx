"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/shared/utils/cn";
import { Icon, type IconName } from "@/shared/components/Icon";

const NAV_ITEM_CONFIGS: ReadonlyArray<{
  readonly key: "dashboard" | "orders" | "catalog" | "profile";
  readonly href: string;
  readonly icon: IconName;
}> = [
  { key: "dashboard", href: ROUTES.store.dashboard, icon: "LayoutDashboard" },
  { key: "orders", href: ROUTES.store.orders, icon: "ClipboardList" },
  { key: "catalog", href: ROUTES.store.catalog, icon: "BookOpen" },
  { key: "profile", href: ROUTES.store.profile, icon: "User" },
];

export interface StoreNavProps {
  readonly currentPath?: string;
}

export function StoreNav({ currentPath }: StoreNavProps) {
  const t = useTranslations("StoreShell.StoreNav");

  return (
    <nav
      aria-label={t("ariaLabel")}
      className={cn(
        "fixed inset-x-0 bottom-0 z-20",
        "border-t border-foreground/[0.06] bg-surface-elevated/95 backdrop-blur-md",
        "shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.18)]",
        "pb-safe",
      )}
    >
      <ul className="mx-auto flex h-16 max-w-2xl items-stretch">
        {NAV_ITEM_CONFIGS.map(({ key, href, icon }) => {
          const isActive = currentPath === href;
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex h-full w-full flex-col items-center justify-center gap-1",
                  "transition-colors duration-150",
                  isActive ? "text-brand" : "text-muted hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-inset",
                )}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1.5 size-1 rounded-full bg-brand-primary",
                      "shadow-[0_0_6px_hsl(var(--brand-primary)/0.6)]",
                    )}
                  />
                )}
                <Icon name={icon} size="md" aria-hidden="true" />
                <span
                  className={cn(
                    "text-[11px] font-medium leading-none tracking-[0.01em]",
                    isActive && "font-semibold",
                  )}
                >
                  {t(`items.${key}`)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
