import type { ComponentPropsWithoutRef } from "react";

export type EyebrowProps = ComponentPropsWithoutRef<"p">;

export function Eyebrow({ className = "", children, ...rest }: EyebrowProps) {
  return (
    <p
      className={`font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-muted ${className}`}
      {...rest}
    >
      {children}
    </p>
  );
}
