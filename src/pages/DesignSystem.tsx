import { Button } from "../components/button";
import { TextInput } from "../components/textInput";
import UserIcon from "../assets/icons/user.svg?react";

export const DesignSystem = () => {
  return (
    <div className="flex flex-col gap-4 p-4 w-full max-w-[800px] mx-auto">
      <h1 className="text-gray-100 text-2xl">HairDay - Design System</h1>

      <div className="py-4 flex flex-col gap-4">
        <h2 className="text-gray-100 text-xl py-4">Input Component</h2>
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
        <h2 className="text-gray-100 text-xl py-4">Buttons Components</h2>

        <div className="py-4 flex flex-col gap-4">
          <h3 className="text-gray-100 text-lg pb-1">Primary</h3>
          <Button label="Agendar" />
          <Button label="Agendar" disabled />
        </div>

        <div className="py-4 flex flex-col gap-4">
          <h3 className="text-gray-100 text-lg pb-1">Secondary</h3>
          <Button label="09:00" variant="secondary" />
          <Button label="10:00" variant="secondary" selected />
          <Button label="10:00" variant="secondary" disabled />
        </div>
      </div>
    </div>
  );
};
