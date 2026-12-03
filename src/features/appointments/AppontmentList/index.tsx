import { ListHeader } from "./ListHeader";
import { ScheduledCard } from "./ScheduledCard";
import { availableTimes } from "../constants";
import type { Appointment, AppointmentActions } from "../types";
import { useState } from "react";

export interface AppointmentListProps extends AppointmentActions {
  appointments: Appointment[];
}

export const AppointmentList = ({
  appointments,
  handleDelete,
}: AppointmentListProps) => {
  const today = new Date();
  const currentMonth = String(today.getMonth() + 1).padStart(2, "0");
  const currentDay = String(today.getDate()).padStart(2, "0");
  const currentDate = `${today.getFullYear()}-${currentMonth}-${currentDay}`;
  const [selectedDate, setSelectedDate] = useState(currentDate);

  const filteredAppointments = appointments.filter(
    (appointment) => appointment.date === selectedDate,
  );

  return (
    <div className="flex flex-col gap-3 px-3 py-20 lg:p-10 lg:px-0 lg:py-20 w-full lg:max-w-[682px]">
      <ListHeader
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />
      <ScheduledCard
        period={availableTimes.morning}
        appointments={filteredAppointments}
        handleDelete={handleDelete}
      />
      <ScheduledCard
        period={availableTimes.afternoon}
        appointments={filteredAppointments}
        handleDelete={handleDelete}
      />
      <ScheduledCard
        period={availableTimes.night}
        appointments={filteredAppointments}
        handleDelete={handleDelete}
      />
    </div>
  );
};
