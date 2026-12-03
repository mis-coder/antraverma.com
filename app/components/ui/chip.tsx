import type { ComponentPropsWithoutRef } from "react";

export type ChipProps = ComponentPropsWithoutRef<"span">;

export function Chip({ className = "", children, ...rest }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-line bg-card px-3 py-1 text-[13px] text-ink ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}
