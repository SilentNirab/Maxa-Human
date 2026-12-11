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
  "inline-flex items-center justify-center gap-[8px] whitespace-nowrap rounded-[100px] font-medium leading-[1.5] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1259b0] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-[#030405] text-white hover:bg-[#1a1d21]",
        secondary: "bg-[#030405]/5 text-[#030405] hover:bg-[#030405]/10",
        outline:
          "bg-white border border-[#030405]/10 text-[#030405] hover:bg-[#f6f6f6]",
        gradient:
          "bg-white border-2 border-[#1e66c8] text-[#030405] hover:bg-[#eef3fc]",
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

    if (href) {
      return (
        <a href={href} className={classes}>
          {iconLeft && <span className={cn("shrink-0 inline-flex items-center", iconSize)}>{iconLeft}</span>}
          <span>{children}</span>
          {rightSlot && <span className={cn("shrink-0 inline-flex items-center", iconSize)}>{rightSlot}</span>}
        </a>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {iconLeft && <span className={cn("shrink-0 inline-flex items-center", iconSize)}>{iconLeft}</span>}
        <span>{children}</span>
        {rightSlot && <span className={cn("shrink-0 inline-flex items-center", iconSize)}>{rightSlot}</span>}
      </button>
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
