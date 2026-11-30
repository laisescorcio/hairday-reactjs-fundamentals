import { useState, type SubmitEvent } from "react";
import { Button } from "../../../components/Button.tsx";
import { useClients } from "../../../hooks/useClients.ts";
import { FormClient } from "./FormClient.tsx";
import { FormDate } from "./FormDate.tsx";
import { FormHeader } from "./FormHeader.tsx";
import { FormTimeSlotPicker } from "./FormTimeSlot/FormTimeSlotPicker.tsx";

export const AppointmentForm = () => {
  const {
    // data,
    isPending,
    isError,
    error,
  } = useClients();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [clientName, setClientName] = useState("");

  const canSchedule = selectedDate && selectedTime && clientName.trim();

  const hasSelectedDate = selectedDate !== "";

  if (isPending) {
    return <p>Carregando...</p>;
  }

  if (isError) {
    return <p>Erro {error.message}</p>;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const savedAppointments = localStorage.getItem("appointments");
    const appointments = savedAppointments ? JSON.parse(savedAppointments) : [];

    if (!canSchedule) return;

    const appointment = {
      id: crypto.randomUUID(),
      date: selectedDate,
      time: selectedTime,
      clientName: clientName.trim(),
    };

    appointments.push(appointment);

    localStorage.setItem("appointments", JSON.stringify(appointments));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col w-full lg:max-w-[498px] min-w-0 bg-gray-700 p-10 lg:p-20 rounded-xl"
    >
      <FormHeader />

      <FormDate
        selectedDate={selectedDate}
        onSelectDate={(date) => {
          setSelectedDate(date);
          setSelectedTime(null);
        }}
      />

      <FormTimeSlotPicker
        selectedTime={selectedTime}
        hasSelectedDate={hasSelectedDate}
        onSelectTime={setSelectedTime}
      />

      <FormClient clientName={clientName} onClientNameChanged={setClientName} />

      <Button
        type="submit"
        label="Agendar"
        className="mt-6"
        disabled={!canSchedule}
      />
    </form>
  );
};
