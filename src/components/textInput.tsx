import { cva } from "class-variance-authority";
import UserIcon from "../assets/icons/user.svg?react";

interface TextInputProps extends React.ComponentProps<"input"> {
  containerClassName?: string;
}

export const InputContainerVariants = cva(
  `
    w-full h-12 p-3 rounded-lg border border-gray-500 outline-0
    `,
  {},
);

export const TextInputVariants = cva(
  `
    w-full h-12 p-3 rounded-lg
    text-base text-gray-200 outline-0
    `,
  {},
);

export const TextInput = ({
  containerClassName,
  className,
  ...props
}: TextInputProps) => {
  return (
    <div className={containerClassName}>
      <UserIcon />
      <input className={TextInputVariants({ className })} {...props} />;
    </div>
  );
};
