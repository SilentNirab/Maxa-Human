import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-2 rounded-full font-medium transition-colors",
  {
    variants: {
      variant: {
        subtle: "bg-[#030405]/5 text-[#030405] px-4 py-2 text-[16px]",
        glass: "bg-white/10 text-white backdrop-blur-md px-4 py-2 text-[16px]",
        white: "bg-white text-[#030405] px-4 py-2 text-[16px]",
        pillDark: "bg-[#030405] text-white px-3 py-1.5 text-[14px]",
        pillMuted: "bg-[#f4f4f4] text-[#030405] px-3 py-1.5 text-[12px]",
      },
    },
    defaultVariants: {
      variant: "subtle",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
