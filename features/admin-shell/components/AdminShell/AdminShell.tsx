"use client";

import { useTranslations } from "next-intl";

import { AdminHeader } from "@/features/admin-shell/components/AdminHeader";
import { BottomNav } from "@/shared/components/BottomNav";
import { ADMIN_NAV_ITEMS } from "@/shared/constants/navigation";

import type { AdminShellProps } from "./AdminShell.types";

export function AdminShell({ activePath, user, onSignOut, children }: AdminShellProps) {
  const tNav = useTranslations("AdminShell.BottomNav");
  const items = ADMIN_NAV_ITEMS.map((item) => ({
    ...item,
    label: tNav(`items.${item.key}`),
  }));

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <AdminHeader user={user} onSignOut={onSignOut} />
      <main className="flex-1 overflow-y-auto px-4 py-4 pb-24">{children}</main>
      <BottomNav items={items} activePath={activePath} ariaLabel={tNav("ariaLabel")} />
    </div>
  );
}
