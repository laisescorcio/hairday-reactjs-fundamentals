import { HeaderScheduleCard } from "./HeaderScheduledCard";
import { Text } from "../../../../components/Text";
import type { availableTimes } from "../../constants";
import { ScheduledItem } from "./ScheduledItem";

interface ScheduledCardProps {
  period: typeof availableTimes.morning;
}

export const ScheduledCard = ({ period }: ScheduledCardProps) => {
  const { name, icon, times } = period;
  const firstTime = times[0]?.replace(":00", "h");
  const lastTime = times.at(-1)?.replace(":00", "h");

  return (
    <div className="rounded-lg border border-gray-600 ">
      <div className="flex flex-row items-center justify-between py-3 px-5 border-b border-b-gray-600">
        <HeaderScheduleCard name={name} icon={icon} />
        <Text className="text-sm text-gray-400">
          {firstTime}–{lastTime}
        </Text>
      </div>
      <ScheduledItem />
    </div>
  );
};
