import * as React from "react";

/** Bracketed uppercase-mono taxonomy label — HIVE's signature copy motif. */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color tone. `accent` is Hive Red. */
  tone?: "accent" | "muted" | "navy";
  /** Wrap content in [ … ] brackets. Default true. */
  brackets?: boolean;
  children?: React.ReactNode;
}

export function Tag(props: TagProps): JSX.Element;
