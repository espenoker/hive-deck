import * as React from "react";

/** Square icon-only control for toolbars and tile headers. */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ghost" | "solid" | "outline";
  size?: "sm" | "md";
  /** Accessible label (also used as tooltip). */
  label: string;
  children?: React.ReactNode;
}

export function IconButton(props: IconButtonProps): JSX.Element;
