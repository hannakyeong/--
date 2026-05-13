import type { HTMLAttributes, ReactNode } from "react";
import "./Badge.css";

export type BadgeType = "recommend" | "pick" | "update";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  type: BadgeType;
  children?: ReactNode;
}

const DEFAULT_TEXT: Record<BadgeType, string> = {
  recommend: "추천",
  pick: "Pick",
  update: "Update",
};

export function Badge({ type, className, children, ...rest }: BadgeProps) {
  const classes = ["ui-badge", className].filter(Boolean).join(" ");

  return (
    <span className={classes} data-type={type} {...rest}>
      {children ?? DEFAULT_TEXT[type]}
    </span>
  );
}
