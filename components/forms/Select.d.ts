import * as React from "react";

/** Native select styled to match HIVE fields, with a square chevron. */
export interface SelectOption { value: string; label: string; }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Options as strings or {value,label}. */
  options?: Array<string | SelectOption>;
  /** Empty leading option. */
  placeholder?: string;
  children?: React.ReactNode;
}

export function Select(props: SelectProps): JSX.Element;
