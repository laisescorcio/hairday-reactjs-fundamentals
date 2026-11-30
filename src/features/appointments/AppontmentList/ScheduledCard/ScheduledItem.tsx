import { Text } from "../../../../components/Text";
import type { Appointment } from "../../types";

interface ScheduledItemProps {
  periodAppointment: Appointment;
}

export const ScheduledItem = ({ periodAppointment }: ScheduledItemProps) => {
  return (
    <div className="flex flex-row gap-5 py-6 px-5">
      <Text className="title-md text-gray-200">{periodAppointment.time}</Text>
      <Text className="text-md text-gray-200">
        {periodAppointment.clientName}
      </Text>
    </div>
  );
};
