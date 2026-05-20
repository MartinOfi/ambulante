export interface TimelineStep {
  readonly key: string;
  readonly label: string;
  readonly timestamp?: string;
}

export interface OrderStatusTimelineProps {
  readonly steps: ReadonlyArray<TimelineStep>;
  readonly currentKey: string;
  readonly isTerminalError?: boolean;
  readonly ariaLabel?: string;
  readonly className?: string;
}
