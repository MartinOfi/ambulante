"use client";

import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";

import { Row } from "@/shared/components/layout";
import type { User } from "@/shared/types/user";

interface AdminHeaderProps {
  readonly user: User;
  readonly onSignOut: () => void | Promise<void>;
}

export function AdminHeader({ user, onSignOut }: AdminHeaderProps) {
  const t = useTranslations("AdminShell.Header");
  const displayLabel = user.displayName ?? user.email;

  return (
    <header className="safe-top flex h-14 items-center border-b border-border bg-surface-elevated px-4">
      <Row align="center" justify="between" className="w-full">
        <span className="text-sm font-medium text-foreground">{displayLabel}</span>
        <button
          type="button"
          onClick={onSignOut}
          aria-label={t("signOutAriaLabel")}
          className="flex items-center gap-1 rounded-md px-2 py-1 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
        >
          <LogOut size={16} aria-hidden="true" />
          <span>{t("signOut")}</span>
        </button>
      </Row>
    </header>
  );
}
