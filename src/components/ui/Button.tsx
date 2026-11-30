import Link from "next/link";
import type {
  ButtonHTMLAttributes,
  MouseEventHandler,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
}

type LinkButtonProps = BaseButtonProps & {
  href: string;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#C4F55C] text-[#10110F] hover:bg-[#D4FF75] border border-[#C4F55C]/90 shadow-sm shadow-[#C4F55C]/15 transition-all duration-200",
  secondary:
    "bg-[#20221E] text-[#F5F5F0] hover:bg-[#282B25] hover:text-white border border-[#30332B] hover:border-[#C4F55C]/40 transition-all duration-200",
  outline:
    "bg-[#20221E]/70 text-[#F5F5F0] hover:bg-[#20221E] hover:text-white border border-[#30332B] hover:border-[#C4F55C]/40 transition-all duration-200",
  ghost:
    "bg-transparent text-[#A4A99B] hover:text-[#F5F5F0] hover:bg-[#20221E] border border-transparent transition-all duration-200",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-5 text-sm sm:text-[0.9375rem] gap-2",
  lg: "h-12 px-6 text-[0.9375rem] gap-2.5",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    iconLeft,
    iconRight,
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center rounded-lg font-medium tracking-[-0.01em] active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const inner = (
    <>
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </>
  );

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={props.onClick}
          className={classes}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {inner}
      </Link>
    );
  }

  const {
    href: _href,
    variant: _variant,
    size: _size,
    iconLeft: _iconLeft,
    iconRight: _iconRight,
    className: _className,
    children: _children,
    ...rest
  } = props as NativeButtonProps & { href?: undefined };

  void _href;
  void _variant;
  void _size;
  void _iconLeft;
  void _iconRight;
  void _className;
  void _children;

  return (
    <button type={rest.type ?? "button"} className={classes} {...rest}>
      {inner}
    </button>
  );
}
