import type { ReactNode } from "react";

import type { User } from "@/shared/types/user";

export interface AdminShellProps {
  readonly activePath: string;
  readonly user: User;
  readonly onSignOut: () => void | Promise<void>;
  readonly children: ReactNode;
}
