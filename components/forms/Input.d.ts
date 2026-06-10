import * as React from "react";

/** Text input with mono label, hint and error states. Sharp, red focus ring. */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Uppercase mono field label. */
  label?: string;
  /** Helper text below the field. */
  hint?: string;
  /** Error message — turns the field red and replaces the hint. */
  error?: string;
  required?: boolean;
  /** Use mono font for the value (IDs, codes, coordinates). */
  mono?: boolean;
}

export function Input(props: InputProps): JSX.Element;
