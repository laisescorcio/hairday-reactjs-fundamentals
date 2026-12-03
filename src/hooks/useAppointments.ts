import { useEffect, useState } from "react";
import type { Appointment } from "../features/appointments/types";

function loadAppointments() {
  const savedAppointments = localStorage.getItem("appointments");
  return savedAppointments ? JSON.parse(savedAppointments) : [];
}

export function useAppointments() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(loadAppointments);

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const handleSchedule = (appointment: Appointment) => {
    setAppointments((prev) => {
      const alreadyBooked = prev.some((item) => {
        return item.date === appointment.date && item.time === appointment.time;
      });
      if (alreadyBooked) {
        return prev;
      }

      return [...prev, appointment];
    });
  };

  const handleDelete = (id: string) => {
    setAppointments((prev) => {
      return prev.filter((prevItem) => prevItem.id !== id);
    });
  };

  return {
    appointments,
    handleSchedule,
    handleDelete,
  };
}
