import { HeaderScheduleCard } from "./HeaderScheduledCard";
import { Text } from "../../../../components/Text";
import type { availableTimes } from "../../constants";
import { ScheduledItem } from "./ScheduledItem";
import type { Appointment, AppointmentActions } from "../../types";

interface ScheduledCardProps extends AppointmentActions {
  period: typeof availableTimes.morning;
  appointments: Appointment[];
}

export const ScheduledCard = ({
  period,
  appointments,
  handleDelete,
}: ScheduledCardProps) => {
  const { name, icon, times } = period;
  const firstTime = times[0]?.replace(":00", "h");
  const lastTime = times.at(-1)?.replace(":00", "h");

  const periodAppointments = appointments.filter((appointment) =>
    times.includes(appointment.time),
  );

  return (
    <div className="rounded-lg border border-gray-600">
      <div className="flex flex-row items-center justify-between py-3 px-5 border-b border-b-gray-600">
        <HeaderScheduleCard name={name} icon={icon} />
        <Text variant="text-sm" className="text-gray-400">
          {firstTime}–{lastTime}
        </Text>
      </div>
      <div className="flex flex-col py-6 px-5 gap-0.5">
        {periodAppointments.length === 0 ? (
          <Text variant="text-sm" className="p-5 text-gray-400">
            Nenhum agendamento para este período
          </Text>
        ) : (
          periodAppointments.map((periodAppointment) => {
            return (
              <ScheduledItem
                key={periodAppointment.id}
                periodAppointment={periodAppointment}
                handleDelete={handleDelete}
              />
            );
          })
        )}
      </div>
    </div>
  );
};
