import { Text } from "../../../components/Text.tsx";
import { ListDate } from "./ListDate.tsx";

export interface DateProps {
  setSelectedDate: (date: string) => void;
}
export const ListHeader = ({ setSelectedDate }: DateProps) => (
  <div className="flex flex-row items-center justify-between pb-8">
    <div className="flex flex-col">
      <Text as="h1" variant="title-lg" className="text-gray-100 leading-8">
        Sua agenda
      </Text>
      <Text as="p" variant="text-sm" className="text-gray-300 leading-5">
        Consulte os seus cortes de cabelo agendados por dia
      </Text>
    </div>
    <ListDate setSelectedDate={setSelectedDate} />
  </div>
);
