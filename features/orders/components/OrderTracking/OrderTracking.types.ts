import type { Order } from "@/shared/schemas/order";
import type { Store } from "@/shared/types/store";

export interface OrderTrackingProps {
  readonly order: Order;
  readonly store?: Store;
  readonly onConfirmOnTheWay: () => void;
  readonly onCancel: () => void;
  readonly isCancelling: boolean;
  readonly isConfirmingOnTheWay: boolean;
}
