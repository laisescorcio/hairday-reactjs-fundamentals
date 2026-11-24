import { useClients } from "../../hooks/useClients";
import { CreateClientForm } from "../clients/CreateClientForm";

export const AppointmentForm = () => {
  const { data, isPending, isError, error } = useClients();

  if (isPending) {
    return <p>Carregando...</p>;
  }

  if (isError) {
    return <p>Erro {error.message}</p>;
  }

  return (
    <div className="flex flex-col">
      <h2>Clientes</h2>

      {data.users.map((client) => {
        return (
          <p key={client.id}>
            {client.firstName} {client.lastName}
          </p>
        );
      })}

      <CreateClientForm />
    </div>
  );
};
