import { Button } from "./button";
import { TextInput } from "./textInput";
import { useClients } from "../hooks/useClients";
import UserIcon from "../assets/icons/user.svg?react";

export const AppointmentList = () => {
  const { data, refetch, isFetching } = useClients();
  return (
    <div className="flex flex-col gap-4 p-4">
      AppointmentList
      <p>Clientes encontrados: {data?.users.length ?? 0}</p>
      <button onClick={() => refetch()} disabled={isFetching}></button>
      <Button
        onClick={() => refetch()}
        disabled={isFetching}
        label={isFetching ? "Atualizando..." : "Atualizar clientes"}
      />
      <Button label="Agendar" />
      <Button label="09:00" variant="secondary" />
      <Button label="10:00" variant="secondary" selected />
      <Button label="10:00" variant="secondary" disabled />
      <TextInput icon={UserIcon} iconClassName="text-yellow" />
    </div>
  );
};
