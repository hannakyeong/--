import type { ImgHTMLAttributes } from "react";

export interface LogoProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "width" | "height"
> {
  alt?: string;
}

export function Logo({ alt = "NEXON", ...props }: LogoProps) {
  return (
    <img src="/logo-nexon.png" alt={alt} width={100} height={24} {...props} />
  );
}
