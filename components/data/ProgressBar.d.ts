import * as React from "react";

/** Thin flat progress / utilisation bar with mono label. */
export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  /** Fill color. `default` is navy. */
  tone?: "default" | "ok" | "warn" | "critical";
}

export function ProgressBar(props: ProgressBarProps): JSX.Element;
