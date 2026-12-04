import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children?: ReactNode;
};

export type ButtonAsButtonProps = CommonProps & {
  as?: "button";
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps>;

export type ButtonAsLinkProps = CommonProps & {
  as: "a";
  href: string;
} & Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps | "href">;

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const base =
  "inline-flex items-center justify-center gap-2 cursor-pointer select-none " +
  "font-display font-semibold text-[15px] text-ink no-underline " +
  "border-2 border-ink rounded-[12px] shadow-hard px-5 py-3 " +
  "transition-[transform,box-shadow] duration-75 " +
  "active:translate-y-1 active:shadow-[0_0_0_#16161a] " +
  "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue";

const variants: Record<Variant, string> = {
  primary: "bg-coral",
  secondary: "bg-card",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", className = "", children } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if (props.as === "a") {
    const { as: _as, variant: _v, className: _c, children: _ch, href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { as: _as, variant: _v, className: _c, children: _ch, href: _h, type = "button", ...rest } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
