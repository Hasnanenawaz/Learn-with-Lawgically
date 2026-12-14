import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brass text-navy hover:bg-brass-light shadow-[0_1px_0_0_rgb(251_248_242/0.25)_inset]",
        navy: "bg-navy text-paper hover:bg-navy-deep",
        outline:
          "border border-paper/25 bg-transparent text-paper hover:border-brass/60 hover:text-brass-light",
        outlineLight:
          "border border-navy/20 bg-transparent text-navy hover:border-navy/45 hover:bg-navy/[0.03]",
        ghost: "bg-transparent text-navy hover:bg-navy/[0.04]",
        link: "rounded-none bg-transparent p-0 text-brass-deep underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs [&_svg]:size-3.5",
        md: "h-11 px-5 text-sm [&_svg]:size-4",
        lg: "h-12 px-6 text-[15px] [&_svg]:size-4",
        icon: "size-10 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
