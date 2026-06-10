import * as React from "react";

/**
 * Modal dialog — the only component that uses a real drop shadow. Sharp body,
 * a top accent rule (navy, or red for high-stakes confirmations).
 */
export interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  /** Use the red top rule for destructive/critical confirmations. */
  accent?: boolean;
  /** Footer actions (usually Buttons). */
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export function Dialog(props: DialogProps): JSX.Element | null;
