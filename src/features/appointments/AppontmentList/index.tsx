import { ListHeader } from "./ListHeader";
import { ScheduledCard } from "./ScheduledCard";
import { availableTimes } from "../constants";

export const AppointmentList = () => {
  return (
    <div className="flex flex-col gap-3 p-10 lg:p-20 w-full">
      <ListHeader />
      <ScheduledCard period={availableTimes.morning} />
      <ScheduledCard period={availableTimes.afternoon} />
      <ScheduledCard period={availableTimes.night} />
    </div>
  );
};
