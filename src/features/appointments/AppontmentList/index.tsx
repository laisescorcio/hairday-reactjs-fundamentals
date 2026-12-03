import { ListHeader } from "./ListHeader";
import { ScheduledCard } from "./ScheduledCard";
import { availableTimes } from "../constants";
import type { Appointment, AppointmentActions } from "../types";
import { useState } from "react";
import { getCurrentDate } from "../../../utils/date";

export interface AppointmentListProps extends AppointmentActions {
  appointments: Appointment[];
}

export const AppointmentList = ({
  appointments,
  handleDelete,
}: AppointmentListProps) => {
  const [selectedDate, setSelectedDate] = useState(getCurrentDate);

  const filteredAppointments = appointments.filter(
    (appointment) => appointment.date === selectedDate,
  );

  return (
    <div className="flex flex-col gap-3 px-3 py-20 lg:p-10 lg:px-0 lg:py-20 w-full lg:max-w-[682px]">
      <ListHeader
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />
      {Object.entries(availableTimes).map(([key, period]) => (
        <ScheduledCard
          key={key}
          period={period}
          appointments={filteredAppointments}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
};
