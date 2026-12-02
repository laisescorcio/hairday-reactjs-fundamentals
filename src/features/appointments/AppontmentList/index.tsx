import { ListHeader } from "./ListHeader";
import { ScheduledCard } from "./ScheduledCard";
import { availableTimes } from "../constants";
import type { Appointment } from "../types";
import { useState } from "react";

export interface AppointmentListProps {
  appointments: Appointment[];
}

export const AppointmentList = ({ appointments }: AppointmentListProps) => {
  const today = new Date();
  const currentMonth = String(today.getMonth() + 1).padStart(2, "0");
  const currentDay = String(today.getDate()).padStart(2, "0");
  const currentDate = `${today.getFullYear()}-${currentMonth}-${currentDay}`;
  const [selectedDate, setSelectedDate] = useState(currentDate);

  const filteredAppointments = appointments.filter(
    (appointment) => appointment.date === selectedDate,
  );

  return (
    <div className="flex flex-col gap-3 p-10 lg:p-20 w-full">
      <ListHeader
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />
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
