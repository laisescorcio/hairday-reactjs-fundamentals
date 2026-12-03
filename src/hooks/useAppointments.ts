import { useEffect, useState } from "react";
import type { Appointment } from "../features/appointments/types";

function loadAppointments(): Appointment[] {
  try {
    const savedAppointments = localStorage.getItem("appointments");
    const savedAppointmentsParsed =
      savedAppointments && JSON.parse(savedAppointments);
    return Array.isArray(savedAppointmentsParsed)
      ? savedAppointmentsParsed
      : [];
  } catch (error) {
    console.error("Failed to load appointments:", error);
    return [];
  }
}

export function useAppointments() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(loadAppointments);

  useEffect(() => {
    try {
      localStorage.setItem("appointments", JSON.stringify(appointments));
    } catch (error) {
      console.error("Failed to save appointments:", error);
    }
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
