import CalendarIcon from "../../../assets/icons/calendar.svg?react";
import { Text } from "../../../components/Text.tsx";
import { TextInput } from "../../../components/TextInput.tsx";
import ChevronDownIcon from "../../../assets/icons/chevron-down.svg?react";
import { getCurrentDate } from "../../../utils/date.ts";

interface FormDateProp {
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export const FormDate = ({ selectedDate, onSelectDate }: FormDateProp) => (
  <div className="flex flex-col">
    <div className="flex flex-col pt-6">
      <Text
        as="label"
        htmlFor="appointment-date"
        variant="title-md"
        className="text-gray-200 leading-6 pb-2"
      >
        Data
      </Text>
      <TextInput
        id="appointment-date"
        type="date"
        min={getCurrentDate()}
        icon={CalendarIcon}
        className="[&::-webkit-calendar-picker-indicator]:opacity-0"
        iconClassName="text-yellow"
        rightIcon={ChevronDownIcon}
        rightIconClassName="text-gray-300"
        placeholder="Selecione a Data"
        value={selectedDate}
        onChange={(event) => onSelectDate(event.target.value)}
      />
    </div>
  </div>
);
