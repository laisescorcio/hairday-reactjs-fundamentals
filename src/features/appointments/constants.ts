import MorningIcon from "../../assets/icons/morning.svg?react";
import AfternoonIcon from "../../assets/icons/afternoon.svg?react";
import NightIcon from "../../assets/icons/night.svg?react";

export const availableTimes = {
  morning: {
    name: "Manhã",
    icon: MorningIcon,
    times: ["09:00", "10:00", "11:00", "12:00"],
  },
  afternoon: {
    name: "Tarde",
    icon: AfternoonIcon,
    times: ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  },
  night: {
    name: "Noite",
    icon: NightIcon,
    times: ["19:00", "20:00", "21:00"],
  },
};
