import * as React from "react";

/**
 * HIVE primary action button. Sharp-cornered, APK Galeria semibold.
 * Interaction steps within the ramp — never changes hue.
 *
 * @startingPoint section="Core" subtitle="Sharp-cornered action button" viewport="700x200"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. */
  variant?: "primary" | "secondary" | "ghost" | "accent";
  /** Control height. */
  size?: "sm" | "md" | "lg";
  /** Stretch to fill container width. */
  block?: boolean;
  /** Icon element rendered before the label. */
  iconLeft?: React.ReactNode;
  /** Icon element rendered after the label. */
  iconRight?: React.ReactNode;
  /** Render as a different element, e.g. "a". */
  as?: "button" | "a";
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
