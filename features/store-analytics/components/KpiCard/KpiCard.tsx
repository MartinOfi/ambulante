import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { KPI_STATUS } from "./KpiCard.types";
import type { KpiCardProps, KpiStatus } from "./KpiCard.types";

const STATUS_CLASSES: Record<KpiStatus, string> = {
  [KPI_STATUS.SUCCESS]: "bg-success/15 text-success",
  [KPI_STATUS.WARNING]: "bg-warning/15 text-warning",
  [KPI_STATUS.DANGER]: "bg-destructive/15 text-destructive",
  [KPI_STATUS.NEUTRAL]: "bg-muted/15 text-muted-foreground",
};

const STATUS_LABELS: Record<KpiStatus, string> = {
  [KPI_STATUS.SUCCESS]: "Bien",
  [KPI_STATUS.WARNING]: "Atención",
  [KPI_STATUS.DANGER]: "Bajo objetivo",
  [KPI_STATUS.NEUTRAL]: "—",
};

export function KpiCard({ label, value, description, status, target, testId }: KpiCardProps) {
  return (
    <Card data-testid={testId}>
      <CardHeader className="pb-1">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-3xl font-bold tracking-tight">{value}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
        <div className="flex items-center gap-2">
          <span
            data-status={status}
            className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_CLASSES[status]}`}
          >
            {STATUS_LABELS[status]}
          </span>
          {target !== undefined && <span className="text-xs text-muted-foreground">{target}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
