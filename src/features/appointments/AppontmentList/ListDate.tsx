import CalendarIcon from "../../../assets/icons/calendar.svg?react";
import { TextInput } from "../../../components/TextInput.tsx";

export const ListDate = () => (
  <div className="flex flex-col">
    <TextInput
      type="date"
      icon={CalendarIcon}
      className="[&::-webkit-calendar-picker-indicator]:opacity-0"
      iconClassName="text-yellow"
      placeholder="Selecione a Data"
    />
  </div>
);
