import { Link } from "react-router";
import { AppointmentForm } from "../features/appointments/AppointmentForm";
import { AppointmentList } from "../features/appointments/AppontmentList";
import { useEffect, useState } from "react";
import type { Appointment } from "../features/appointments/types";
import { Logo } from "../components/Logo";

function loadAppointments() {
  const savedAppointments = localStorage.getItem("appointments");
  return savedAppointments ? JSON.parse(savedAppointments) : [];
}

export const Home = () => {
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

  return (
    <div className="flex flex-col gap-4 w-full max-w-[1440px] mx-auto relative">
      <div className="flex flex-row justify-between gap-4 p-3 w-full max-w-[1440px] mx-auto absolute right-3 -top-3">
        <div className="bg-gray-600 w-[139px] h-[56px] flex justify-center items-center rounded-br-2xl">
          <Logo />
        </div>
        <Link
          to="/design-system"
          className="px-3 py-2 w-fit text-gray-400 cursor-pointer underline hover:bg-transparent hover:text-gray-300 flex justify-center items-center mt-4 lg:mt-0"
        >
          Ir para o Design System
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row justify-start gap-3 lg:gap-[clamp(12px,calc(100vw-1204px),112px)] p-3 w-full mx-auto">
        <AppointmentForm
          appointments={appointments}
          handleSchedule={handleSchedule}
        />
        <AppointmentList
          appointments={appointments}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
};
