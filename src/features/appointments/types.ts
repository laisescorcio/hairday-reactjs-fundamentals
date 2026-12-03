export interface Appointment {
  id: string;
  date: string;
  time: string;
  clientName: string;
}

export interface AppointmentActions {
  handleDelete: (id: Appointment["id"]) => void;
}

export interface DateProps {
  selectedDate: string;
  setSelectedDate: (date: string) => void;
}
