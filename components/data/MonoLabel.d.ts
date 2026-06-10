import * as React from "react";

/** Uppercase mono micro-label with an optional red tick marker. */
export interface MonoLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "muted" | "accent" | "strong";
  /** Lead with a small Hive Red square tick. */
  tick?: boolean;
  children?: React.ReactNode;
}

export function MonoLabel(props: MonoLabelProps): JSX.Element;
