import { ListHeader } from "./ListHeader";
import { ScheduledCard } from "./ScheduledCard";
import { availableTimes } from "../constants";
import type { Appointment } from "../types";
import { useState } from "react";

export interface AppointmentListProps {
  appointments: Appointment[];
}

export const AppointmentList = ({ appointments }: AppointmentListProps) => {
  const [selectedDate, setSelectedDate] = useState("");

  const filteredAppointments = appointments.filter(
    (appointment) => appointment.date === selectedDate,
  );

  return (
    <div className="flex flex-col gap-3 p-10 lg:p-20 w-full">
      <ListHeader setSelectedDate={setSelectedDate} />
      <ScheduledCard
        period={availableTimes.morning}
        appointments={filteredAppointments}
      />
      <ScheduledCard
        period={availableTimes.afternoon}
        appointments={filteredAppointments}
      />
      <ScheduledCard
        period={availableTimes.night}
        appointments={filteredAppointments}
      />
    </div>
  );
};
