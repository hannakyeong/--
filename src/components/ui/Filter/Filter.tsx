import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Filter.css";

export interface FilterProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  selected?: boolean;
  children: ReactNode;
}

export function Filter({
  selected = false,
  className,
  children,
  ...rest
}: FilterProps) {
  const classes = ["ui-filter", className].filter(Boolean).join(" ");
  return (
    <button
      type="button"
      className={classes}
      data-selected={selected}
      aria-pressed={selected}
      {...rest}
    >
      {children}
    </button>
  );
}
