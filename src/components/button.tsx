import { cva } from "class-variance-authority";

interface ButtonProps extends React.ComponentProps<"button"> {
  label: string;
}

export const buttonVariants = cva(
  `w-full flex justify-center items-center cursor-pointer
  text-sm font-bold uppercase
  bg-yellow text-gray-900 h-14 rounded-lg
  border-2 border-transparent
  enabled:hover:border-yellow-light
  disabled:opacity-30 disabled:cursor-not-allowed
  `,
  {},
);

export const Button = ({ label, className, ...props }: ButtonProps) => {
  return (
    <button className={buttonVariants({ className })} {...props}>
      {label}
    </button>
  );
};
