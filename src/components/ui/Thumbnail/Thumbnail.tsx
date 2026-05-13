import type { CSSProperties, ImgHTMLAttributes } from "react";
import "./Thumbnail.css";

export interface ThumbnailProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "width" | "height"
> {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
}

function toSize(v: number | string): string {
  return typeof v === "number" ? `${v}px` : v;
}

export function Thumbnail({
  src,
  alt,
  width = 153,
  height = 192,
  className,
  style,
  ...rest
}: ThumbnailProps) {
  const classes = ["ui-thumbnail", className].filter(Boolean).join(" ");
  const composedStyle: CSSProperties = {
    width: toSize(width),
    height: toSize(height),
    ...style,
  };

  return (
    <div className={classes} style={composedStyle}>
      <img className="ui-thumbnail__img" src={src} alt={alt} {...rest} />
    </div>
  );
}
