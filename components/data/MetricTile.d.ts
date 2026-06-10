import * as React from "react";

/** KPI tile — big APK Galeria number, mono label, optional delta. */
export interface MetricTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Uppercase mono label. */
  label?: string;
  /** The headline figure. */
  value: React.ReactNode;
  /** Small trailing unit (%, km/h, …). */
  unit?: string;
  /** Change indicator text. */
  delta?: React.ReactNode;
  /** Direction tints + sets the delta glyph. */
  deltaDir?: "up" | "down" | "flat";
}

export function MetricTile(props: MetricTileProps): JSX.Element;
