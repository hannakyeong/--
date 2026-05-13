import type { ButtonHTMLAttributes } from "react";
import "./SwiperPagenation.css";

export interface SwiperPagenationProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  gameName: string;
  eventName: string;
  active?: boolean;
  type?: "button" | "submit" | "reset";
}

export function SwiperPagenation({
  gameName,
  eventName,
  active = false,
  type = "button",
  className,
  ...rest
}: SwiperPagenationProps) {
  const classes = ["ui-swiper-pagenation", className].filter(Boolean).join(" ");

  return (
    <button
      type={type}
      className={classes}
      data-active={active}
      aria-pressed={active}
      {...rest}
    >
      <span className="ui-swiper-pagenation__game">{gameName}</span>
      <span className="ui-swiper-pagenation__event">{eventName}</span>
    </button>
  );
}
