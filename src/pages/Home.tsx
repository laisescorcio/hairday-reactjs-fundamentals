import { Link } from "react-router";
import { AppointmentForm } from "../features/appointments/AppointmentForm";
import { AppointmentList } from "../features/appointments/AppointmentList";
import { Logo } from "../components/Logo";
import { useAppointments } from "../hooks/useAppointments";

export const Home = () => {
  const { appointments, handleDelete, handleSchedule } = useAppointments();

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
