import * as React from "react";

/** Dark notification card with a status-colored left rule. */
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  status?: "default" | "ok" | "warn" | "critical";
  /** Uppercase mono kicker above the message. */
  title?: string;
  onClose?: () => void;
  children?: React.ReactNode;
}

export function Toast(props: ToastProps): JSX.Element;
