import { Button } from "./button";
import { TextInput } from "./textInput";
import { useClients } from "../hooks/useClients";

export const AppointmentList = () => {
  const { data, refetch, isFetching } = useClients();
  return (
    <div>
      AppointmentList
      <p>Clientes encontrados: {data?.users.length ?? 0}</p>
      <button onClick={() => refetch()} disabled={isFetching}></button>
      <Button
        onClick={() => refetch()}
        disabled={isFetching}
        label={isFetching ? "Atualizando..." : "Atualizar clientes"}
      />
      <TextInput />
    </div>
  );
};
