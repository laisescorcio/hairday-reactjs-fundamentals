import CalendarIcon from "../../../assets/icons/calendar.svg?react";
import { Text } from "../../../components/Text.tsx";
import { TextInput } from "../../../components/TextInput.tsx";

export const FormDate = () => (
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
);
