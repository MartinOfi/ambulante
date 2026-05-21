"use client";

import type { ReactNode } from "react";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useCurrentStoreQuery } from "@/shared/hooks/useCurrentStoreQuery";
import { ROUTES } from "@/shared/constants/routes";
import { useAvailability } from "@/features/store-shell/hooks/useAvailability";
import { useLocationPublishing } from "@/features/store-shell/hooks/useLocationPublishing";
import { StoreShell } from "./StoreShell";

const AVAILABILITY_ON_TOAST_ID = "availability-toggle-on";
const AVAILABILITY_OFF_TOAST_ID = "availability-toggle-off";

export interface StoreShellContainerProps {
  readonly children: ReactNode;
}

export function StoreShellContainer({ children }: StoreShellContainerProps) {
  const pathname = usePathname();
  const { replace } = useRouter();
  const storeQuery = useCurrentStoreQuery();
  const { isAvailable, toggle } = useAvailability();
  const { locationStatus } = useLocationPublishing();
  const t = useTranslations("StoreShell.AvailabilityToggle");

  const handleToggleAvailability = () => {
    const willBeAvailable = !isAvailable;
    toggle();
    // Cada estado usa su propio id: dismiss del id opuesto cierra solo el
    // toast contrario (si estaba visible) sin afectar otros toasts de la app.
    // Reusar el mismo id para el mismo estado evita apilados al togglear varias
    // veces consecutivas el mismo lado.
    if (willBeAvailable) {
      toast.dismiss(AVAILABILITY_OFF_TOAST_ID);
      toast.success(t("toastOnTitle"), {
        id: AVAILABILITY_ON_TOAST_ID,
        description: t("toastOnDescription"),
        duration: 4500,
      });
    } else {
      toast.dismiss(AVAILABILITY_ON_TOAST_ID);
      toast(t("toastOffTitle"), {
        id: AVAILABILITY_OFF_TOAST_ID,
        description: t("toastOffDescription"),
        duration: 3500,
      });
    }
  };

  useEffect(() => {
    if (!storeQuery.isSuccess) return;
    const store = storeQuery.data;

    if (store === null) {
      if (pathname !== ROUTES.store.pendingApproval && pathname !== ROUTES.store.rejected) {
        replace(ROUTES.auth.registerStore);
      }
      return;
    }

    if (store.validationStatus === "pending" && pathname !== ROUTES.store.pendingApproval) {
      replace(ROUTES.store.pendingApproval);
      return;
    }

    if (store.validationStatus === "rejected" && pathname !== ROUTES.store.rejected) {
      replace(ROUTES.store.rejected);
    }
  }, [storeQuery.isSuccess, storeQuery.data, pathname, replace]);

  const store = storeQuery.data;
  const isOperational =
    store !== null && store !== undefined && store.validationStatus === "approved";

  if (!isOperational) {
    return <>{children}</>;
  }

  return (
    <StoreShell
      activePath={pathname}
      isAvailable={isAvailable}
      locationStatus={locationStatus}
      onToggleAvailability={handleToggleAvailability}
    >
      {children}
    </StoreShell>
  );
}
