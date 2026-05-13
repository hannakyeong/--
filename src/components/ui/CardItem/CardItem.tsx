import type { ButtonHTMLAttributes } from "react";
import { Badge } from "../Badge";
import { Icon } from "../Icon";
import { Thumbnail } from "../Thumbnail";
import "./CardItem.css";

export type CardItemLayout = "vertical" | "horizontal";
export type CardItemStatus = "default" | "hover";
export type CardItemDevice = "desktop" | "mobile";

export interface CardItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  layout?: CardItemLayout;
  image: { src: string; alt: string };
  name: string;
  category?: string;
  showUpdateBadge?: boolean;
  devices?: CardItemDevice[];
  status?: CardItemStatus;
}

export function CardItem({
  layout = "vertical",
  image,
  name,
  category,
  showUpdateBadge = false,
  devices = ["desktop", "mobile"],
  status,
  className,
  ...rest
}: CardItemProps) {
  const classes = ["ui-card-item", className].filter(Boolean).join(" ");

  return (
    <button
      type="button"
      className={classes}
      data-layout={layout}
      data-status={status}
      {...rest}
    >
      <span className="ui-card-item__image-zone">
        <Thumbnail
          src={image.src}
          alt={image.alt}
          width="100%"
          height="100%"
          className="ui-card-item__thumbnail"
        />
      </span>
      <span className="ui-card-item__info">
        <span className="ui-card-item__title">
          <span className="ui-card-item__name">{name}</span>
          {category && (
            <span className="ui-card-item__category">{category}</span>
          )}
        </span>
        <span className="ui-card-item__deco">
          {showUpdateBadge ? (
            <Badge type="update" />
          ) : (
            <span className="ui-card-item__badge-placeholder" aria-hidden />
          )}
          {devices.length > 0 && (
            <span className="ui-card-item__devices">
              {devices.map((device) => (
                <Icon
                  key={device}
                  name={device}
                  size={24}
                  aria-label={device === "desktop" ? "PC 지원" : "모바일 지원"}
                />
              ))}
            </span>
          )}
        </span>
      </span>
    </button>
  );
}
