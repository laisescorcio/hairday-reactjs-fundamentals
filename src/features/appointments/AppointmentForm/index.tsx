import { useState, type SubmitEvent } from "react";
import { Button } from "../../../components/Button.tsx";
import { useClients } from "../../../hooks/useClients.ts";
import { FormClient } from "./FormClient.tsx";
import { FormDate } from "./FormDate.tsx";
import { FormHeader } from "./FormHeader.tsx";
import { FormTimeSlotPicker } from "./FormTimeSlot/FormTimeSlotPicker.tsx";
import type { Appointment } from "../types.ts";

interface AppointmentFormProps {
  appointments: Appointment[];
  handleSchedule: (schedule: Appointment) => void;
}

export const AppointmentForm = ({
  appointments,
  handleSchedule,
}: AppointmentFormProps) => {
  const {
    // data,
    isPending,
    isError,
    error,
  } = useClients();
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [clientName, setClientName] = useState("");
  const bookedTimes = appointments
    .filter((appointment) => appointment.date === selectedDate)
    .map((appointment) => appointment.time);

  const canSchedule =
    selectedDate &&
    selectedTime &&
    clientName.trim() &&
    !bookedTimes.includes(selectedTime);

  const hasSelectedDate = selectedDate !== "";

  if (isPending) {
    return <p>Carregando...</p>;
  }

  if (isError) {
    return <p>Erro {error.message}</p>;
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSchedule) return;

    const appointment = {
      id: crypto.randomUUID(),
      date: selectedDate,
      time: selectedTime,
      clientName: clientName.trim(),
    };

    handleSchedule(appointment);
    setSelectedTime("");
    setSelectedDate("");
    setClientName("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col w-full m-3 lg:max-w-[498px] min-w-0 bg-gray-700 p-10 lg:p-20 rounded-xl"
    >
      <FormHeader />

      <FormDate
        selectedDate={selectedDate}
        onSelectDate={(date) => {
          setSelectedDate(date);
          setSelectedTime("");
        }}
      />

      <FormTimeSlotPicker
        selectedTime={selectedTime}
        hasSelectedDate={hasSelectedDate}
        onSelectTime={setSelectedTime}
        bookedTimes={bookedTimes}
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
