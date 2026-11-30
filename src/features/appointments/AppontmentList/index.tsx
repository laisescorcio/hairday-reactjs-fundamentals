import { Button } from "../../../components/Button";
import { useClients } from "../../../hooks/useClients";
import { ListHeader } from "./ListHeader";

export const AppointmentList = () => {
  const { data, refetch, isFetching } = useClients();
  return (
    <div className="flex flex-col gap-4 p-10 lg:p-20 w-full">
      <ListHeader />
      <p>Clientes encontrados: {data?.users.length ?? 0}</p>
      <button onClick={() => refetch()} disabled={isFetching}></button>
      <Button
        onClick={() => refetch()}
        disabled={isFetching}
        label={isFetching ? "Atualizando..." : "Atualizar clientes"}
      />
    </div>
  );
};
