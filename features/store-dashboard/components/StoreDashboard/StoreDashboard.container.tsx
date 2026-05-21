"use client";

import { useStoreOrdersQuery } from "@/features/orders/hooks/useStoreOrdersQuery";
import { useCurrentStoreQuery } from "@/shared/hooks/useCurrentStoreQuery";
import { NotificationOptInContainer } from "@/features/store-dashboard/components/NotificationOptIn";
import { StoreDashboard } from "./StoreDashboard";

export function StoreDashboardContainer() {
  const storeQuery = useCurrentStoreQuery();
  const storeId = storeQuery.data?.id ?? null;

  const ordersQuery = useStoreOrdersQuery({ storeId });

  return (
    <StoreDashboard
      incomingOrders={ordersQuery.data ?? []}
      isLoadingOrders={ordersQuery.isPending && storeId !== null}
      notificationOptInSlot={<NotificationOptInContainer />}
    />
  );
}
