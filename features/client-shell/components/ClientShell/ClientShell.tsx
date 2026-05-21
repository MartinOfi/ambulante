"use client";

import { useTranslations } from "next-intl";

import { BottomNav } from "@/shared/components/BottomNav";
import { CLIENT_NAV_ITEMS } from "@/shared/constants/navigation";

import type { ClientShellProps } from "./ClientShell.types";

export function ClientShell({ children, activePath }: ClientShellProps) {
  const t = useTranslations("ClientShell");
  const tNav = useTranslations("ClientShell.BottomNav");

  const items = CLIENT_NAV_ITEMS.map((item) => ({
    ...item,
    label: tNav(`items.${item.key}`),
  }));

  return (
    <div className="flex h-dvh flex-col">
      <header className="safe-top flex h-14 items-center border-b border-border bg-surface px-4">
        <span className="text-lg font-semibold tracking-tight">{t("appName")}</span>
      </header>
      <main className="flex-1 overflow-y-auto pb-24">{children}</main>
      <BottomNav items={items} activePath={activePath} ariaLabel={tNav("ariaLabel")} />
    </div>
  );
}
