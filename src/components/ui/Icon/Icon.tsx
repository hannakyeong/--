import type { CSSProperties, SVGAttributes } from "react";

export type IconName =
  | "location"
  | "search"
  | "chevronLeft"
  | "chevronRight"
  | "menu"
  | "newpage"
  | "desktop"
  | "mobile"
  | "card";

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, "color"> {
  name: IconName;
  size?: number | string;
  color?: string;
  className?: string;
  "aria-label"?: string;
}

const PATHS: Record<IconName, string> = {
  location:
    "M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z",
  search:
    "M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14Z",
  chevronLeft: "M17.77 3.77 16 2 6 12l10 10 1.77-1.77L9.54 12l8.23-8.23Z",
  chevronRight: "M6.23 20.23 8 22l10-10L8 2 6.23 3.77 14.46 12l-8.23 8.23Z",
  menu: "M2 15.5v2h20v-2H2Zm0-5v2h20v-2H2Zm0-5v2h20v-2H2Z",
  newpage: "M6 17.59 14.59 9H9V7h9v9h-2v-5.59L7.41 19 6 17.59Z",
  desktop:
    "M21 2H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h7l-2 3v1h8v-1l-2-3h7c1.11 0 2-.9 2-2V4c0-1.11-.89-2-2-2Zm0 12H3V4h18v10Z",
  mobile:
    "M17 1.01 7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99ZM17 19H7V5h10v14Z",
  card: "M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2Zm0 14H4v-6h16v6Zm0-10H4V6h16v2Z",
};

export function Icon({
  name,
  size = 24,
  color,
  className,
  style,
  "aria-label": ariaLabel,
  ...rest
}: IconProps) {
  const decorative = !ariaLabel;
  const composedStyle: CSSProperties = {
    color: color ?? "var(--color-icon-grey)",
    ...style,
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={composedStyle}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={ariaLabel}
      data-icon={name}
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
