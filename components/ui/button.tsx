import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1259b0] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-[#030405] text-white hover:bg-[#1a1d21]",
        white: "bg-white text-[#030405] hover:bg-white/90",
        glass: "bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
        subtle: "bg-[#030405]/5 text-[#030405] hover:bg-[#030405]/10",
        outlineBrand:
          "bg-white text-[#030405] border-2 border-[#1e66c8] hover:bg-[#eef3fc]",
        ghost: "bg-transparent text-current hover:bg-black/5",
      },
      size: {
        default: "h-[60px] px-7 text-[18px]",
        md: "h-[48px] px-5 text-[16px]",
        sm: "h-[36px] px-4 text-[14px]",
        icon: "h-12 w-12 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
