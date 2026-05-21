import {
  AUDIT_LOG_ACTOR_LABEL,
  AUDIT_LOG_STATUS_LABEL,
} from "@/features/admin-audit-log/constants/audit-log.constants";
import type { AuditLogEntry } from "@/features/admin-audit-log/types/audit-log.types";
import { cn } from "@/shared/utils/cn";
import type { TransitionTimelineProps } from "./TransitionTimeline.types";

const TERMINAL_STATUS_CLASSES: Record<string, string> = {
  FINALIZADO: "border-success bg-success/10",
  RECHAZADO: "border-destructive bg-destructive/10",
  CANCELADO: "border-destructive bg-destructive/10",
  EXPIRADO: "border-muted bg-muted/10",
};

const TIMESTAMP_FORMAT = new Intl.DateTimeFormat("es-AR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function formatTimestamp(date: Date): string {
  return TIMESTAMP_FORMAT.format(date);
}

function sortEntriesAscending(entries: readonly AuditLogEntry[]): readonly AuditLogEntry[] {
  return entries.toSorted(
    (first, second) => first.occurredAt.getTime() - second.occurredAt.getTime(),
  );
}

function TimelineEntry({ entry }: { readonly entry: AuditLogEntry }) {
  const statusLabel =
    AUDIT_LOG_STATUS_LABEL[entry.newStatus as keyof typeof AUDIT_LOG_STATUS_LABEL] ??
    entry.newStatus;
  const actorLabel =
    AUDIT_LOG_ACTOR_LABEL[entry.actor as keyof typeof AUDIT_LOG_ACTOR_LABEL] ?? entry.actor;
  const terminalClass = TERMINAL_STATUS_CLASSES[entry.newStatus] ?? "";

  return (
    <li
      className={cn(
        "flex flex-col gap-1 rounded-lg border px-4 py-3 text-sm",
        "border-border bg-surface-elevated",
        terminalClass,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-semibold text-foreground">{statusLabel}</span>
        <span className="text-xs text-muted-foreground">{formatTimestamp(entry.occurredAt)}</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>Actor:</span>
        <span className="font-medium text-foreground">{actorLabel}</span>
        <span className="ml-auto opacity-60">{entry.eventType}</span>
      </div>
    </li>
  );
}

export function TransitionTimeline({ entries }: TransitionTimelineProps) {
  if (entries.length === 0) {
    return <p className="text-sm text-muted-foreground">Sin transiciones registradas.</p>;
  }

  const sortedEntries = sortEntriesAscending(entries);

  return (
    <ol role="list" aria-label="Línea de tiempo de transiciones" className="flex flex-col gap-2">
      {sortedEntries.map((entry) => (
        <TimelineEntry key={`${entry.newStatus}-${entry.occurredAt.getTime()}`} entry={entry} />
      ))}
    </ol>
  );
}
