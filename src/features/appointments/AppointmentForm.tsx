import { useClients } from "../../hooks/useClients";
// import { CreateClientForm } from "../clients/CreateClientForm";
import { Text } from "../../components/Text";
import { TextInput } from "../../components/TextInput";
import CalendarIcon from "../../assets/icons/calendar.svg?react";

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
    <div className="flex flex-col">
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

      {/* {data.users.map((client) => {
        return (
          <p key={client.id}>
            {client.firstName} {client.lastName}
          </p>
        );
      })}

      <CreateClientForm /> */}
    </div>
  );
};
