import * as React from "react";

/** Square status marker + optional mono label. The control-room workhorse. */
export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: "ok" | "warn" | "critical" | "idle";
  /** Slow opacity pulse — use for live/active states. */
  pulse?: boolean;
  children?: React.ReactNode;
}

export function StatusDot(props: StatusDotProps): JSX.Element;
