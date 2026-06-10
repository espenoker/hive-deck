import * as React from "react";

/** Compact mono status/count badge. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "solid" | "outline" | "ok" | "warn" | "critical";
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
