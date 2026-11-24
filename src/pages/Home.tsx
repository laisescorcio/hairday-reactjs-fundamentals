import { Link } from "react-router";
import { AppointmentForm } from "../features/appointments/AppointmentForm";
import { AppointmentList } from "../features/appointments/AppointmentList";

export const Home = () => {
  return (
    <div className="flex flex-col gap-4 p-4 w-full max-w-[800px] mx-auto">
      <h1 className="text-gray-100 text-2xl">HairDay - Agenda</h1>

      <Link
        to="/design-system"
        className="border border-gray-500 rounded-lg px-3 py-2 w-fit text-gray-400 hover:bg-gray-800"
      >
        Voltar ao Design System
      </Link>

      <div className="flex flex-row">
        <AppointmentForm />
        <AppointmentList />
      </div>
    </div>
  );
};
