import { ListHeader } from "./ListHeader";
import { ScheduledCard } from "./ScheduledCard";
import { availableTimes } from "../constants";
import type { Appointment } from "../types";

export interface AppointmentListProps {
  appointments: Appointment[];
}

export const AppointmentList = ({ appointments }: AppointmentListProps) => {
  return (
    <div className="flex flex-col gap-3 p-10 lg:p-20 w-full">
      <ListHeader />
      <ScheduledCard
        period={availableTimes.morning}
        appointments={appointments}
      />
      <ScheduledCard
        period={availableTimes.afternoon}
        appointments={appointments}
      />
      <ScheduledCard
        period={availableTimes.night}
        appointments={appointments}
      />
    </div>
  );
};
