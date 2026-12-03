import { cva } from "class-variance-authority";
import { Icon } from "./Icon";
import { useRef } from "react";
interface TextInputProps extends React.ComponentProps<"input"> {
  containerClassName?: string;
  iconClassName?: string;
  icon?: React.ComponentProps<typeof Icon>["svg"];
}

export const InputContainerVariants = cva(
  `
    w-full min-w-[152px] h-12 p-3 rounded-lg border border-gray-500 outline-0 gap-2
    flex flex-row items-center
    hover:border-yellow-dark
    focus-within:border-yellow-dark
    `,
);

export const InputIconVariants = cva(
  `
    w-5 h-5 p-0.5
    `,
);

export const TextInputVariants = cva(
  `
    pl-3
    text-base text-gray-200 outline-0
    `,
);

export const TextInput = ({
  containerClassName,
  iconClassName,
  className,
  icon,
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
    </div>
  );
};
