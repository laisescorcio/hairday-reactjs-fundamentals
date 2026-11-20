interface IconProps extends React.ComponentProps<"svg"> {
  svg: React.FC<React.ComponentProps<"svg">>;
}

export const Icon = ({ svg: SvgCustom, ...props }: IconProps) => {
  return <SvgCustom {...props} />;
};
