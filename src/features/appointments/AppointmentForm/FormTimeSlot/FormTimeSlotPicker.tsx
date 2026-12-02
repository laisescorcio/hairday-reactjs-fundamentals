import { Text } from "../../../../components/Text";
import { availableTimes } from "../../constants";
import { FormTimeSlotGroup } from "./FormTimeSlotGroup";

export interface FormTimeSlotPickerProp {
  bookedTimes: string[];
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
  hasSelectedDate: boolean;
}

export const FormTimeSlotPicker = ({
  bookedTimes,
  selectedTime,
  onSelectTime,
  hasSelectedDate,
}: FormTimeSlotPickerProp) => {
  return (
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
          <FormTimeSlotGroup
            title="Manhã"
            times={availableTimes.morning.times}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
            hasSelectedDate={hasSelectedDate}
            bookedTimes={bookedTimes}
          />
          <FormTimeSlotGroup
            title="Tarde"
            times={availableTimes.afternoon.times}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
            hasSelectedDate={hasSelectedDate}
            bookedTimes={bookedTimes}
          />
          <FormTimeSlotGroup
            title="Noite"
            times={availableTimes.night.times}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
            hasSelectedDate={hasSelectedDate}
            bookedTimes={bookedTimes}
          />
        </div>
      </div>
    </div>
  );
};
