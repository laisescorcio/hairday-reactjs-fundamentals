import { Button } from "../../../../components/Button";
import { Text } from "../../../../components/Text";

interface TimeSlotGroupProps {
  title: string;
  times: string[];
}

export const FormTimeSlotGroup = ({ title, times }: TimeSlotGroupProps) => {
  return (
    <div className="flex flex-col">
      <Text as="h2" variant="text-sm" className="text-gray-200 leading-5 pb-2">
        {title}
      </Text>
      <div className="flex flex-row flex-wrap gap-2">
        {times.map((time) => {
          return <Button key={time} label={time} variant="secondary" />;
        })}
      </div>
    </div>
  );
};
