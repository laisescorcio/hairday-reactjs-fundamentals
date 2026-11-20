import { cva } from "class-variance-authority";
import { Icon } from "./icon";

export const IconButtonVariant = cva(
  `cursor-pointer text-yellow hover:text-yellow-dark`,
  {},
);

export const IconButtonIconVariant = cva(`w-8 h-8 py-1`, {});

interface IconButtonProp extends React.ComponentProps<"button"> {
  icon: React.ComponentProps<typeof Icon>["svg"];
  iconClassName?: string;
}

export const IconButton = ({
  icon,
  className,
  iconClassName,
  ...props
}: IconButtonProp) => {
  return (
    <button {...props} className={IconButtonVariant({ className })}>
      <Icon
        svg={icon}
        className={IconButtonIconVariant({ className: iconClassName })}
      />
    </button>
  );
};
