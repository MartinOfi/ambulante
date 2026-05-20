"use client";

import { useOrderRealtime } from "@/features/orders/hooks/useOrderRealtime";
import { useOrderQuery } from "@/features/orders/hooks/useOrderQuery";
import { useCancelOrderMutation } from "@/features/orders/hooks/useCancelOrderMutation";
import { useConfirmOnTheWayMutation } from "@/features/orders/hooks/useConfirmOnTheWayMutation";
import { useStoreByIdQuery } from "@/features/map/hooks/useStoreByIdQuery";
import { OrderTracking } from "./OrderTracking";

interface OrderTrackingContainerProps {
  readonly orderId: string;
}

export function OrderTrackingContainer({ orderId }: OrderTrackingContainerProps) {
  const { data: order, isLoading, isError } = useOrderQuery(orderId);
  const { mutate: cancel, isPending: isCancelling } = useCancelOrderMutation();
  const { mutate: confirmOnTheWay, isPending: isConfirmingOnTheWay } = useConfirmOnTheWayMutation();

  useOrderRealtime(orderId);

  const { data: store } = useStoreByIdQuery(order?.storeId ?? null);

  if (isLoading) {
    return (
      <div className="mx-auto flex max-w-lg justify-center px-4 py-12">
        <span
          role="status"
          aria-label="Cargando pedido"
          className="size-6 animate-spin rounded-full border-2 border-brand-primary border-t-transparent"
        />
      </div>
    );
  }

  if (isError || order === undefined || order === null) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12 text-center">
        <p className="text-sm text-muted">No se encontró el pedido.</p>
      </div>
    );
  }

  return (
    <OrderTracking
      order={order}
      store={store ?? undefined}
      onConfirmOnTheWay={() => confirmOnTheWay(orderId)}
      onCancel={() => cancel({ publicId: orderId })}
      isCancelling={isCancelling}
      isConfirmingOnTheWay={isConfirmingOnTheWay}
    />
  );
}
