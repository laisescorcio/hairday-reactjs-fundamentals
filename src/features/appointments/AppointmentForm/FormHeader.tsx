import { Text } from "../../../components/Text.tsx";

export const FormHeader = () => (
  <div className="flex flex-col">
    <Text as="h1" variant="title-lg" className="text-gray-100 leading-8">
      Agende um atendimento
    </Text>
    <Text as="p" variant="text-sm" className="text-gray-300 leading-5">
      Selecione data, horário e informe o nome do cliente para criar o
      agendamento
    </Text>
  </div>
);
