"use client";

import type { ReactNode } from "react";

import { useTranslations } from "next-intl";

import { AvailabilityToggle } from "@/features/store-shell/components/AvailabilityToggle/AvailabilityToggle";
import type { LocationPublishingStatus } from "@/features/store-shell/hooks/useLocationPublishing";
import { BottomNav } from "@/shared/components/BottomNav";
import { STORE_NAV_ITEMS } from "@/shared/constants/navigation";

export interface StoreShellProps {
  readonly children: ReactNode;
  readonly activePath: string;
  readonly isAvailable: boolean;
  readonly locationStatus: LocationPublishingStatus;
  readonly onToggleAvailability: () => void;
}

export function StoreShell({
  children,
  activePath,
  isAvailable,
  locationStatus,
  onToggleAvailability,
}: StoreShellProps) {
  const tNav = useTranslations("StoreShell.BottomNav");
  const items = STORE_NAV_ITEMS.map((item) => ({
    ...item,
    label: tNav(`items.${item.key}`),
  }));

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 shrink-0">
        <AvailabilityToggle
          isAvailable={isAvailable}
          locationStatus={locationStatus}
          onToggle={onToggleAvailability}
        />
      </header>

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pt-4 pb-24">{children}</main>

      <BottomNav items={items} activePath={activePath} ariaLabel={tNav("ariaLabel")} />
    </div>
  );
}
