import CalendarIcon from "../../../assets/icons/calendar.svg?react";
import { TextInput } from "../../../components/TextInput.tsx";
import type { DateProps } from "./ListHeader.tsx";

export const ListDate = ({ selectedDate, setSelectedDate }: DateProps) => (
  <div className="flex flex-col">
    <TextInput
      type="date"
      icon={CalendarIcon}
      value={selectedDate}
      className="[&::-webkit-calendar-picker-indicator]:opacity-0"
      iconClassName="text-yellow"
      placeholder="Selecione a Data"
      onChange={(e) => setSelectedDate(e.target.value)}
    />
  </div>
);
