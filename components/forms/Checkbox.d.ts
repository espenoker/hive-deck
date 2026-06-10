import * as React from "react";

/** Square checkbox with navy fill and ice check. */
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
}

export function Checkbox(props: CheckboxProps): JSX.Element;
