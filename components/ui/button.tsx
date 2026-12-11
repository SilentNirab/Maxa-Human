import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Maxa Human Design System Button (Figma node 289:28615)
 * Variants: primary | secondary | outline | gradient | white | glass
 * Sizes: lg (60px) | sm (48px)
 */
const buttonVariants = cva(
  "group/btn inline-flex items-center justify-center gap-[8px] whitespace-nowrap rounded-[100px] font-medium leading-[1.5] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1259b0] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-[#030405] text-white hover:bg-[#1a1d21]",
        secondary: "bg-[#030405]/5 text-[#030405] hover:bg-[#030405]/10",
        outline:
          "bg-white border border-[#030405]/10 text-[#030405] hover:bg-[#f6f6f6] hover:border-[#030405]/25",
        gradient:
          "border-2 border-transparent text-[#030405] [background:linear-gradient(#ffffff,#ffffff)_padding-box,linear-gradient(90deg,#1e66c8_0%,#fa762a_100%)_border-box] hover:[background:linear-gradient(#eef3fc,#eef3fc)_padding-box,linear-gradient(90deg,#1e66c8_0%,#fa762a_100%)_border-box]",
        white: "bg-white text-[#030405] hover:bg-white/90",
        glass:
          "bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
      },
      size: {
        lg: "h-[60px] pl-[28px] pr-[24px] text-[18px]",
        sm: "h-[48px] pl-[20px] pr-[18px] text-[16px]",
        /** Alias for backwards compatibility */
        default: "h-[60px] pl-[28px] pr-[24px] text-[18px]",
        md: "h-[48px] pl-[20px] pr-[18px] text-[16px]",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "lg",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  showRightArrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      href,
      iconLeft,
      iconRight,
      showRightArrow = false,
      children,
      ...props
    },
    ref
  ) => {
    const iconSize = size === "sm" || size === "md" ? "h-[18px] w-[18px]" : "h-[20px] w-[20px]";
    const rightSlot = iconRight ?? (showRightArrow ? <ArrowRight className={iconSize} /> : null);

    const classes = cn(buttonVariants({ variant, size, className }));

    const labelContent = (
      <span className="relative inline-flex overflow-hidden leading-[1.5]">
        <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
    );

    if (href) {
      return (
        <a href={href} className={classes}>
          {iconLeft && (
            <span
              className={cn(
                "shrink-0 inline-flex items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-x-0.5 group-hover/btn:scale-105",
                iconSize
              )}
            >
              {iconLeft}
            </span>
          )}
          {labelContent}
          {rightSlot && (
            <span
              className={cn(
                "shrink-0 inline-flex items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:rotate-45",
                iconSize
              )}
            >
              {rightSlot}
            </span>
          )}
        </a>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {iconLeft && (
          <span
            className={cn(
              "shrink-0 inline-flex items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5 group-hover:scale-105",
              iconSize
            )}
          >
            {iconLeft}
          </span>
        )}
        {labelContent}
        {rightSlot && (
          <span
            className={cn(
              "shrink-0 inline-flex items-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
              iconSize
            )}
          >
            {rightSlot}
          </span>
        )}
      </button>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
