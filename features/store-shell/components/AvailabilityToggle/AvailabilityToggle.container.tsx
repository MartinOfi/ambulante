"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useAvailability } from "@/features/store-shell/hooks/useAvailability";
import { useLocationPublishing } from "@/features/store-shell/hooks/useLocationPublishing";
import { AvailabilityToggle } from "./AvailabilityToggle";

export function AvailabilityToggleContainer() {
  const { isAvailable, isPending, toggle } = useAvailability();
  const { locationStatus } = useLocationPublishing();
  const t = useTranslations("StoreShell.AvailabilityToggle");

  const handleToggle = () => {
    const willBeAvailable = !isAvailable;
    toggle();

    if (willBeAvailable) {
      toast.success(t("toastOnTitle"), {
        description: t("toastOnDescription"),
        duration: 4500,
      });
    } else {
      toast(t("toastOffTitle"), {
        description: t("toastOffDescription"),
        duration: 3500,
      });
    }
  };

  return (
    <AvailabilityToggle
      isAvailable={isAvailable}
      locationStatus={locationStatus}
      onToggle={handleToggle}
      disabled={isPending}
    />
  );
}
