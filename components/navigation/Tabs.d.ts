import * as React from "react";

export interface TabItem { id: string; label: string; count?: number; }

/** Horizontal mono tab bar with a Hive Red active underline. Controlled. */
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: TabItem[];
  /** Active tab id. Defaults to the first item. */
  value?: string;
  onChange?: (id: string) => void;
}

export function Tabs(props: TabsProps): JSX.Element;
