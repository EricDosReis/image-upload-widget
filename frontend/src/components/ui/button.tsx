import { Slot } from "@radix-ui/react-slot";
import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";

const variants = tv({
  base: "text-zinc-400 rounded-lg hover:text-zinc-100 hover:cursor-pointer hover:bg-zinc-700 disabled:opacity-50 disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:pointer-events-none",
  variants: {
    size: {
      default: "px-3 py-2",
      icon: "p-2",
      small: "p-1",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof variants> & { asChild?: boolean };

export function Button({ size, className, asChild, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return <Component className={variants({ size, className })} {...props} />;
}
