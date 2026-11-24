import { useClients } from "../../hooks/useClients";
import { Text } from "../../components/Text";
import { TextInput } from "../../components/TextInput";
import CalendarIcon from "../../assets/icons/calendar.svg?react";
import UserIcon from "../../assets/icons/user.svg?react";
import { Button } from "../../components/Button";
import { availableTimes } from "./constants";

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

      <div className="flex flex-col">
        <div className="flex flex-col pt-6">
          <Text
            as="h2"
            variant="title-md"
            className="text-gray-200 leading-6 pb-2"
          >
            Horários
          </Text>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <Text
                as="h2"
                variant="text-sm"
                className="text-gray-200 leading-5 pb-2"
              >
                Manhã
              </Text>
              <div className="flex flex-row flex-wrap gap-2">
                {availableTimes.morning.map((time) => {
                  return <Button key={time} label={time} variant="secondary" />;
                })}
              </div>
            </div>
            <div className="flex flex-col">
              <Text
                as="h2"
                variant="text-sm"
                className="text-gray-200 leading-5 pb-2"
              >
                Tarde
              </Text>
              <div className="flex flex-row flex-wrap gap-2">
                {availableTimes.afternoon.map((time) => {
                  return <Button key={time} label={time} variant="secondary" />;
                })}
              </div>
            </div>
            <div className="flex flex-col">
              <Text
                as="h2"
                variant="text-sm"
                className="text-gray-200 leading-5 pb-2"
              >
                Noite
              </Text>
              <div className="flex flex-row flex-wrap gap-2">
                {availableTimes.night.map((time) => {
                  return <Button key={time} label={time} variant="secondary" />;
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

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
