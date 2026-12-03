import { cva, type VariantProps } from "class-variance-authority";

export const buttonVariants = cva(
  `flex justify-center items-center cursor-pointer  rounded-lg
  `,
  {
    variants: {
      variant: {
        primary: `w-full border-2
    text-sm font-bold uppercase
    bg-yellow text-gray-900 h-14
     border-transparent
    enabled:hover:border-yellow-light
    disabled:opacity-30 disabled:cursor-not-allowed
    `,
        secondary: `border h-10 w-[78.5px] bg-gray-600  p-2
        enabled:hover:bg-gray-500
      disabled:bg-transparent disabled:border-gray-500 disabled:text-gray-500
        `,
      },
      selected: {
        true: ``,
        false: ``,
      },
    },
    compoundVariants: [
      {
        variant: "secondary",
        selected: false,
        class: `border-gray-500 text-gray-200 
                enabled:hover:border-transparent 
                `,
      },
      {
        variant: "secondary",
        selected: true,
        class: `border-yellow text-yellow`,
      },
    ],
    defaultVariants: {
      variant: "primary",
      selected: false,
    },
  },
);

interface ButtonProps
  extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  label: string;
}

export const Button = ({
  variant,
  selected,
  label,
  className,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, selected, className })}
      {...props}
    >
      {label}
    </button>
  );
};
