import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const textVariants = cva(``, {
  variants: {
    variant: {
      "title-lg": "text-2xl font-bold mb-1",
      "title-md": "text-base font-bold",
      "title-sm": "text-sm font-bold",
      "text-md": "text-base font-normal",
      "text-sm": "text-sm font-normal",
    },
  },
  defaultVariants: {
    variant: "text-md",
  },
});

interface TextProps extends VariantProps<typeof textVariants> {
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  children?: React.ReactNode;
  htmlFor?: string;
}

export const Text = ({
  as = "p",
  className,
  variant,
  children,
  ...props
}: TextProps) => {
  return React.createElement(
    as,
    { className: textVariants({ variant, className }), ...props },
    children,
  );
};
