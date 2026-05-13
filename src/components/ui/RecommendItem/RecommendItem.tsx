import type { ButtonHTMLAttributes } from "react";
import { Badge, type BadgeType } from "../Badge";
import { Thumbnail } from "../Thumbnail";
import "./RecommendItem.css";

export type RecommendItemStatus = "default" | "hover";

export interface RecommendItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> {
  image: { src: string; alt: string };
  name: string;
  badgeType?: BadgeType;
  status?: RecommendItemStatus;
}

export function RecommendItem({
  image,
  name,
  badgeType = "pick",
  status,
  className,
  ...rest
}: RecommendItemProps) {
  const classes = ["ui-recommend-item", className].filter(Boolean).join(" ");

  return (
    <button type="button" className={classes} data-status={status} {...rest}>
      <span className="ui-recommend-item__image-zone">
        <Thumbnail
          src={image.src}
          alt={image.alt}
          width="100%"
          height="100%"
          className="ui-recommend-item__thumbnail"
        />
      </span>
      <span className="ui-recommend-item__info">
        <Badge type={badgeType} />
        <span className="ui-recommend-item__name">{name}</span>
      </span>
    </button>
  );
}
