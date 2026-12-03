import { Button } from "../components/Button";
import { TextInput } from "../components/TextInput";
import UserIcon from "../assets/icons/user.svg?react";
import { IconButton } from "../components/IconButton";
import TrashIcon from "../assets/icons/trash.svg?react";
import AfternoonIcon from "../assets/icons/afternoon.svg?react";
import ArrowDownIcon from "../assets/icons/arrow-down.svg?react";
import ArrowLeftIcon from "../assets/icons/arrow-left.svg?react";
import ArrowRightIcon from "../assets/icons/arrow-right.svg?react";
import CalendarIcon from "../assets/icons/calendar.svg?react";
import MorningIcon from "../assets/icons/morning.svg?react";
import NightIcon from "../assets/icons/night.svg?react";
import { Icon } from "../components/Icon";
import { Link } from "react-router";
import { Text } from "../components/Text";
import { Logo } from "../components/Logo";

export const DesignSystem = () => {
  return (
    <div className="flex flex-col gap-4 p-3 w-full max-w-[1440px] mx-auto relative">
      <div className="flex flex-row justify-between gap-4 p-3 w-full max-w-[1440px] mx-auto absolute right-3 -top-3">
        <div className="bg-gray-600 w-[139px] h-[56px] flex justify-center items-center rounded-br-2xl">
          <Logo />
        </div>
        <Link
          to="/"
          className="px-3 py-2 w-fit text-gray-400 cursor-pointer underline hover:bg-transparent hover:text-gray-300 flex justify-center items-center mt-4 lg:mt-0"
        >
          Ir para a Home
        </Link>
      </div>
      <div className="m-auto w-full max-w-[680px]">
        <div className="flex flex-col w-full lg:m-3 min-w-0 bg-gray-700 px-20 py-12 rounded-xl">
          <div className="py-4 flex flex-col gap-4">
            <h2 className="text-gray-100 text-xl py-4">Tipografia:</h2>
            <Text as="h1" variant="title-lg" className="text-gray-200">
              Title Lg
            </Text>
            <Text as="h2" variant="title-md" className="text-gray-200">
              Title Md
            </Text>
            <Text as="h3" variant="title-sm" className="text-gray-200">
              Title Sm
            </Text>
            <Text as="p" variant="text-md" className="text-gray-200">
              Text Md
            </Text>
            <Text as="p" variant="text-sm" className="text-gray-200">
              Text Sm
            </Text>
          </div>

          <div className="py-4 flex flex-col gap-4">
            <h2 className="text-gray-100 text-xl py-4">Input Component:</h2>
            <TextInput
              icon={UserIcon}
              iconClassName="text-yellow"
              placeholder="Nome do cliente"
            />
            <TextInput
              defaultValue={"Helena Sousa"}
              icon={UserIcon}
              iconClassName="text-yellow"
              placeholder="Nome do cliente"
            />
          </div>

          <div className="py-4 flex flex-col gap-4">
            <h2 className="text-gray-100 text-xl py-4">Buttons Components:</h2>

            <div className="py-4 flex flex-col gap-4">
              <h3 className="text-gray-100 text-lg pb-1">Button Primary:</h3>
              <Button label="Agendar" />
              <Button label="Agendar" disabled />
            </div>

            <div className="py-4 flex flex-col gap-4">
              <h3 className="text-gray-100 text-lg pb-1">Button Secondary:</h3>
              <Button label="09:00" variant="secondary" />
              <Button label="10:00" variant="secondary" selected />
              <Button label="10:00" variant="secondary" disabled />
            </div>
          </div>

          <div className="py-4 flex flex-col gap-4">
            <h2 className="text-gray-100 text-xl py-4">Icon:</h2>
            <div className="flex flex-row gap-4">
              <Icon svg={TrashIcon} className="w-8 h-8 py-1 text-white" />
              <Icon svg={AfternoonIcon} className="w-8 h-8 py-1 text-white" />
              <Icon svg={ArrowDownIcon} className="w-8 h-8 py-1 text-white" />
              <Icon svg={ArrowLeftIcon} className="w-8 h-8 py-1 text-white" />
              <Icon svg={ArrowRightIcon} className="w-8 h-8 py-1 text-white" />
              <Icon svg={CalendarIcon} className="w-8 h-8 py-1 text-white" />
              <Icon svg={MorningIcon} className="w-8 h-8 py-1 text-white" />
              <Icon svg={NightIcon} className="w-8 h-8 py-1 text-white" />
              <Icon svg={UserIcon} className="w-8 h-8 py-1 text-white" />
            </div>
          </div>

          <div className="py-4 flex flex-col gap-4">
            <h2 className="text-gray-100 text-xl py-4">Icon Button</h2>
            <IconButton icon={TrashIcon} />
          </div>
        </div>
      </div>
    </div>
  );
};
