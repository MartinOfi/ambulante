"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { useSession } from "@/shared/hooks/useSession";

import { AdminShell } from "./AdminShell";

interface AdminShellContainerProps {
  readonly children: ReactNode;
}

export function AdminShellContainer({ children }: AdminShellContainerProps) {
  const pathname = usePathname();
  const sessionResult = useSession();

  if (sessionResult.status === "loading") {
    return (
      <div className="flex h-dvh items-center justify-center bg-surface">
        <div className="size-6 animate-spin rounded-full border-2 border-border border-t-foreground" />
      </div>
    );
  }

  if (sessionResult.status === "error") {
    return (
      <div className="flex h-dvh items-center justify-center bg-surface">
        <p className="text-sm text-destructive">
          Error al cargar la sesión. Intentá recargar la página.
        </p>
      </div>
    );
  }

  if (sessionResult.status === "unauthenticated") {
    return null;
  }

  return (
    <AdminShell
      activePath={pathname}
      user={sessionResult.session.user}
      onSignOut={sessionResult.signOut}
    >
      {children}
    </AdminShell>
  );
}
