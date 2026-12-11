import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";
import { SmartLink } from "./SmartLink";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary: "bg-accent text-white shadow-sm hover:bg-accent-dark hover:shadow-md",
  secondary: "bg-primary text-white shadow-sm hover:bg-primary-dark hover:shadow-md",
  outline: "border border-primary text-primary hover:bg-primary hover:text-white",
  light: "bg-white text-primary shadow-sm hover:bg-neutral-100",
  outlineLight: "border border-white text-white hover:bg-white hover:text-primary",
  link: "p-0 text-accent hover:text-accent-dark hover:gap-3",
} as const;

const sizes = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional icon rendered before the label. */
  icon?: IconName;
  /** Optional icon rendered after the label. */
  trailingIcon?: IconName;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & { href: string; external?: boolean };
type NativeButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/** One button for the whole site. Pass `href` to render a link styled as a button. */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", icon, trailingIcon, className, children } = props;
  const classes = cn(base, variants[variant], variant !== "link" && sizes[size], className);
  const content = (
    <>
      {icon && <Icon name={icon} className="size-4 shrink-0" />}
      {children}
      {trailingIcon && <Icon name={trailingIcon} className="size-4 shrink-0" />}
    </>
  );

  if (props.href !== undefined) {
    return (
      <SmartLink href={props.href} external={props.external} className={classes}>
        {content}
      </SmartLink>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- strip custom props before spreading onto <button>
  const { variant: _v, size: _s, icon: _i, trailingIcon: _t, className: _c, children: _ch, ...buttonProps } = props;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
