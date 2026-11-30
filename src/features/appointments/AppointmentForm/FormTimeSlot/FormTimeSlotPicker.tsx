import { Text } from "../../../../components/Text";
import { availableTimes } from "../../constants";
import { FormTimeSlotGroup } from "./FormTimeSlotGroup";

export interface FormTimeSlotPickerProp {
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

export const FormTimeSlotPicker = ({
  selectedTime,
  onSelectTime,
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
            times={availableTimes.morning}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
          />
          <FormTimeSlotGroup
            title="Tarde"
            times={availableTimes.afternoon}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
          />
          <FormTimeSlotGroup
            title="Noite"
            times={availableTimes.night}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
          />
        </div>
      </div>
    </div>
  );
};
