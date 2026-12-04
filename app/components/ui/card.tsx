import type { ComponentPropsWithoutRef } from "react";

export type CardProps = ComponentPropsWithoutRef<"div">;

export function Card({ className = "", children, ...rest }: CardProps) {
  return (
    <div
      className={`bg-card border-2 border-ink rounded-card shadow-hard p-4 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
