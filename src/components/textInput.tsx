import { cva } from "class-variance-authority";
import { Icon } from "./icon";
interface TextInputProps extends React.ComponentProps<"input"> {
  containerClassName?: string;
  iconClassName?: string;
  icon?: React.ComponentProps<typeof Icon>["svg"];
}

export const InputContainerVariants = cva(
  `
    w-full h-12 p-3 rounded-lg border border-gray-500 outline-0
    flex flex-row items-center
    hover:border-yellow-dark
    focus-within:border-yellow-dark
    `,
  {},
);

export const InputIconVariants = cva(
  `
    w-5 h-5 p-0.5
    `,
  {},
);

export const TextInputVariants = cva(
  `
    pl-3
    text-base text-gray-200 outline-0
    `,
  {},
);

export const TextInput = ({
  containerClassName,
  iconClassName,
  className,
  icon,
  ...props
}: TextInputProps) => {
  return (
    <div className={InputContainerVariants({ className: containerClassName })}>
      {icon && (
        <Icon
          svg={icon}
          className={InputIconVariants({ className: iconClassName })}
        />
      )}
      <input className={TextInputVariants({ className })} {...props} />
    </div>
  );
};
