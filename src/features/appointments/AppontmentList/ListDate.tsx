import CalendarIcon from "../../../assets/icons/calendar.svg?react";
import { TextInput } from "../../../components/TextInput.tsx";
import type { DateProps } from "./ListHeader.tsx";
import ChevronDownIcon from "../../../assets/icons/chevron-down.svg?react";

export const ListDate = ({ selectedDate, setSelectedDate }: DateProps) => (
  <div className="flex flex-col">
    <TextInput
      aria-label="Selecionar data da agenda"
      type="date"
      icon={CalendarIcon}
      value={selectedDate}
      containerClassName="w-fit!"
      className="w-[10ch] flex-none! [&::-webkit-calendar-picker-indicator]:hidden"
      iconClassName="text-yellow"
      rightIcon={ChevronDownIcon}
      rightIconClassName="text-gray-300 w-4 h-4"
      placeholder="Selecione a Data"
      onChange={(e) => setSelectedDate(e.target.value)}
    />
  </div>
);
