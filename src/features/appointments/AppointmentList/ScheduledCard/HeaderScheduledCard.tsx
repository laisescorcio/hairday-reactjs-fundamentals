import { Icon } from "../../../../components/Icon";
import { Text } from "../../../../components/Text";
import type { availableTimes } from "../../constants";

interface HeaderScheduleCardProps {
  name: string;
  icon: (typeof availableTimes)["morning"]["icon"];
}

export const HeaderScheduleCard = ({ name, icon }: HeaderScheduleCardProps) => (
  <div className="flex flex-row gap-3 items-center">
    <Icon svg={icon} className="text-yellow-dark w-5 h-5" />{" "}
    <Text variant="text-sm" className="text-gray-300">
      {name}
    </Text>
  </div>
);
