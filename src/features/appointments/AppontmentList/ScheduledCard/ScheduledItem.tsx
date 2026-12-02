import { Text } from "../../../../components/Text";
import type { Appointment } from "../../types";
import TrashIcon from "../../../../assets/icons/trash.svg?react";
import { Icon } from "../../../../components/Icon";

interface ScheduledItemProps {
  periodAppointment: Appointment;
}

export const ScheduledItem = ({ periodAppointment }: ScheduledItemProps) => {
  return (
    <div className="flex flex-row items-center justify-between py-6 px-5">
      <div className="flex flex-row gap-5">
        <Text className="title-md text-gray-200">{periodAppointment.time}</Text>
        <Text className="text-md text-gray-200">
          {periodAppointment.clientName}
        </Text>
      </div>
      <Icon svg={TrashIcon} className="w-4 h-4 text-yellow" />
    </div>
  );
};
