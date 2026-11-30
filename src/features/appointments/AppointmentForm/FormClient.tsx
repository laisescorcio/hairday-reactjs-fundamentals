import UserIcon from "../../../assets/icons/user.svg?react";
import { Text } from "../../../components/Text.tsx";
import { TextInput } from "../../../components/TextInput.tsx";

interface FormClientProps {
  clientName: string;
  onClientNameChanged: (name: string) => void;
}

export const FormClient = ({
  clientName,
  onClientNameChanged,
}: FormClientProps) => (
  <div className="flex flex-col">
    <div className="flex flex-col pt-6">
      <Text as="h2" variant="title-md" className="text-gray-200 leading-6 pb-2">
        Cliente
      </Text>
      <TextInput
        icon={UserIcon}
        iconClassName="text-yellow"
        placeholder="Digite seu nome"
        value={clientName}
        onChange={(event) => onClientNameChanged(event.target.value)}
      />
    </div>
  </div>
);
