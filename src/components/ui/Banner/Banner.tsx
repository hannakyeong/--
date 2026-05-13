import type { ImgHTMLAttributes } from "react";

export interface BannerProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "width" | "height"
> {
  alt?: string;
}

export function Banner({
  alt = "마비노기 모바일 달밤의 늑대인간 카카오톡 이모티콘 신규출시",
  style,
  ...props
}: BannerProps) {
  return (
    <img
      src="/banner-mabinogi-wolfman.png"
      alt={alt}
      style={{
        width: "100%",
        height: "auto",
        aspectRatio: "1920 / 560",
        ...style,
      }}
      {...props}
    />
  );
}
