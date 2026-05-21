import { StoreValidationQueueContainer } from "@/features/store-validation/components/StoreValidationQueue/StoreValidationQueue.container";

export default function AdminStoresPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-foreground">Validación de tiendas</h1>
      <div className="overflow-hidden rounded-xl border border-border bg-surface-elevated">
        <StoreValidationQueueContainer />
      </div>
    </div>
  );
}
