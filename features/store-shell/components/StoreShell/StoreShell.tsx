import type { ReactNode } from "react";

import { AvailabilityToggle } from "@/features/store-shell/components/AvailabilityToggle/AvailabilityToggle";
import { StoreNav } from "@/features/store-shell/components/StoreNav/StoreNav";
import type { LocationPublishingStatus } from "@/features/store-shell/hooks/useLocationPublishing";

export interface StoreShellProps {
  readonly children: ReactNode;
  readonly currentPath?: string;
  readonly isAvailable: boolean;
  readonly locationStatus: LocationPublishingStatus;
  readonly onToggleAvailability: () => void;
}

export function StoreShell({
  children,
  currentPath,
  isAvailable,
  locationStatus,
  onToggleAvailability,
}: StoreShellProps) {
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

      <StoreNav currentPath={currentPath} />
    </div>
  );
}
