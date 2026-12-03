import { Text } from "../../../../components/Text";
import type { Appointment, AppointmentActions } from "../../types";
import TrashIcon from "../../../../assets/icons/trash.svg?react";
import { IconButton } from "../../../../components/IconButton";

interface ScheduledItemProps extends AppointmentActions {
  periodAppointment: Appointment;
}

export const ScheduledItem = ({
  periodAppointment,
  handleDelete,
}: ScheduledItemProps) => {
  return (
    <div className="flex flex-row items-center justify-between">
      <div className="flex flex-row gap-5">
        <Text variant="title-md" className="text-gray-200 leading-8">
          {periodAppointment.time}
        </Text>
        <Text variant="text-md" className="text-gray-200 leading-8">
          {periodAppointment.clientName}
        </Text>
      </div>
      <IconButton
        aria-label={`Excluir agendamento de ${periodAppointment.clientName}`}
        icon={TrashIcon}
        type="button"
        iconClassName="w-4 h-4 text-yellow"
        className="w-4 h-4"
        onClick={() => handleDelete(periodAppointment.id)}
      />
    </div>
  );
};
