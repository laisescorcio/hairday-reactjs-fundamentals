import { Button } from "../../../components/Button";
import { useClients } from "../../../hooks/useClients";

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
    </div>
  );
};
