import * as React from "react";

/** Toggle switch — one of the few pill-radius elements in the system. */
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
}

export function Switch(props: SwitchProps): JSX.Element;
