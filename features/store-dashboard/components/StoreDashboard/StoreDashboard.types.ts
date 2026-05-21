import type { ReactNode } from "react";
import type { Order } from "@/shared/schemas/order";

export interface StoreDashboardProps {
  readonly incomingOrders: readonly Order[];
  readonly isLoadingOrders: boolean;
  readonly notificationOptInSlot?: ReactNode;
}
