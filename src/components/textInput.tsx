import { cva } from "class-variance-authority";
import { Icon } from "./Icon";
import { useRef } from "react";
interface TextInputProps extends React.ComponentProps<"input"> {
  containerClassName?: string;
  iconClassName?: string;
  icon?: React.ComponentProps<typeof Icon>["svg"];
  rightIcon?: React.ComponentProps<typeof Icon>["svg"];
  rightIconClassName?: string;
}

export const InputContainerVariants = cva(
  `
  w-full min-w-[152px] px-3 py-3.5
  rounded-lg border border-gray-500 outline-0
  gap-2 flex flex-row items-center
  hover:border-yellow-dark
  focus-within:border-yellow-dark
    `,
);

export const InputIconVariants = cva(
  `
    w-5 h-5 p-0.5
    `,
);

export const InputRightIconVariants = cva(`
  w-4 h-4 shrink-0
`);

export const TextInputVariants = cva(
  `
    flex-1 min-w-0
    text-base text-gray-200 outline-0
  `,
);

export const TextInput = ({
  containerClassName,
  iconClassName,
  className,
  icon,
  rightIcon,
  rightIconClassName,
  ...props
}: TextInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (inputRef.current?.type === "date") {
      inputRef.current.showPicker();
    }
  };

  return (
    <div
      className={InputContainerVariants({ className: containerClassName })}
      onClick={handleClick}
    >
      {icon && (
        <Icon
          svg={icon}
          className={InputIconVariants({ className: iconClassName })}
        />
      )}
      <input
        className={TextInputVariants({ className })}
        {...props}
        ref={inputRef}
      />
      {rightIcon && (
        <Icon
          svg={rightIcon}
          className={InputRightIconVariants({
            className: rightIconClassName,
          })}
        />
      )}
    </div>
  );
};
