import CalendarIcon from "../../../assets/icons/calendar.svg?react";
import UserIcon from "../../../assets/icons/user.svg?react";
import { Button } from "../../../components/Button.tsx";
import { Text } from "../../../components/Text.tsx";
import { TextInput } from "../../../components/TextInput.tsx";
import { useClients } from "../../../hooks/useClients.ts";
import { FormTimeSlotPicker } from "./FormTimeSlot/FormTimeSlotPicker.tsx";

export const AppointmentForm = () => {
  const {
    // data,
    isPending,
    isError,
    error,
  } = useClients();

  if (isPending) {
    return <p>Carregando...</p>;
  }

  if (isError) {
    return <p>Erro {error.message}</p>;
  }

  return (
    <div className="flex flex-col w-full lg:max-w-[498px] min-w-0 bg-gray-700 p-10 lg:p-20 rounded-xl">
      <div className="flex flex-col">
        <Text as="h1" variant="title-lg" className="text-gray-100 leading-8">
          Agende um atendimento
        </Text>
        <Text as="p" variant="text-sm" className="text-gray-300 leading-5">
          Selecione data, horário e informe o nome do cliente para criar o
          agendamento
        </Text>
      </div>

      <div className="flex flex-col">
        <div className="flex flex-col pt-6">
          <Text
            as="h2"
            variant="title-md"
            className="text-gray-200 leading-6 pb-2"
          >
            Data
          </Text>
          <TextInput
            type="date"
            icon={CalendarIcon}
            className="[&::-webkit-calendar-picker-indicator]:opacity-0"
            iconClassName="text-yellow"
            placeholder="Selecione a Data"
          />
        </div>
      </div>

      <FormTimeSlotPicker />

      <div className="flex flex-col">
        <div className="flex flex-col pt-6">
          <Text
            as="h2"
            variant="title-md"
            className="text-gray-200 leading-6 pb-2"
          >
            Cliente
          </Text>
          <TextInput
            icon={UserIcon}
            iconClassName="text-yellow"
            placeholder="Digite seu nome"
          />
        </div>
      </div>

      <Button label="Agendar" className="mt-6" />
    </div>
  );
};
