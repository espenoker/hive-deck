import * as React from "react";

/**
 * Flat rectangular tile — the core HIVE container. No shadow, sharp corners,
 * hairline border. A header (mono title + optional action) is opt-in.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Background surface. */
  surface?: "raised" | "sunken" | "inverse";
  /** Add a 1px hairline border (sits on the page surface). */
  bordered?: boolean;
  /** Body padding when no title is set. */
  pad?: "none" | "md" | "lg";
  /** Uppercase mono header title. Enables the header row. */
  title?: React.ReactNode;
  /** Right-aligned header element (e.g. an IconButton). */
  action?: React.ReactNode;
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
