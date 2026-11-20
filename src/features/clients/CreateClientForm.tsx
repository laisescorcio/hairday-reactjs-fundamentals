import { useState } from "react";
import { useCreateClient } from "../../hooks/useCreateClient";

export function CreateClientForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const { mutate, isPending, isError, isSuccess, error, data } =
    useCreateClient();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    mutate({
      firstName,
      lastName,
      email: "teste@exemplo.com",
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        placeholder="Nome"
        required
      />

      <input
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        placeholder="Sobrenome"
        required
      />

      <button type="submit" disabled={isPending}>
        {isPending ? "Cadastrando..." : "Cadastrar"}
      </button>

      {isError && <p>Erro: {error.message}</p>}

      {isSuccess && <p>Cadastro simulado! ID: {data.id}</p>}
    </form>
  );
}
