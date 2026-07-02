"use client";

import { ReactNode } from "react";
import { HTMLMotionProps, motion } from "framer-motion";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-5 py-3 font-button text-sm font-semibold transition focus-visible:outline-none disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        primary:
          "border-ink bg-ink text-white shadow-glow hover:-translate-y-0.5 hover:bg-slate-900 dark:border-white dark:bg-white dark:text-ink dark:hover:bg-slate-100",
        secondary:
          "border-cornflower/30 bg-white/70 text-ink backdrop-blur-xl hover:-translate-y-0.5 hover:border-cornflower hover:shadow-glow dark:bg-white/10 dark:text-white",
        ghost:
          "border-transparent bg-transparent text-ink hover:bg-cornflower/10 dark:text-white dark:hover:bg-white/10",
        icon:
          "h-11 w-11 border-cornflower/25 bg-white/70 p-0 text-ink backdrop-blur-xl hover:-translate-y-0.5 hover:shadow-glow dark:bg-white/10 dark:text-white"
      },
      size: {
        sm: "min-h-9 px-3 py-2 text-xs",
        md: "min-h-11 px-5 py-3",
        lg: "min-h-12 px-6 py-3.5 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

type SharedProps = VariantProps<typeof buttonVariants> & {
  children: ReactNode;
  className?: string;
};

type AnchorButtonProps = SharedProps &
  Omit<HTMLMotionProps<"a">, "children" | "className"> & {
    as?: "a";
  };

type NativeButtonProps = SharedProps &
  Omit<HTMLMotionProps<"button">, "children" | "className"> & {
    as: "button";
  };

export type ButtonProps = AnchorButtonProps | NativeButtonProps;

export function Button({ className, variant, size, children, as = "a", ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (as === "button") {
    const buttonProps = props as Omit<HTMLMotionProps<"button">, "children" | "className">;
    return (
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={classes}
        {...buttonProps}
      >
        {children}
      </motion.button>
    );
  }

  const anchorProps = props as Omit<HTMLMotionProps<"a">, "children" | "className">;
  return (
    <motion.a
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
      {...anchorProps}
    >
      {children}
    </motion.a>
  );
}
