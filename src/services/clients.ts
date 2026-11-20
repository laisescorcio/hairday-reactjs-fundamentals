export type Client = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
};

export type ClientsResponse = {
  users: Client[];
  total: number;
  skip: number;
  limit: number;
};

export async function fetchClients(): Promise<ClientsResponse> {
  const response = await fetch("https://dummyjson.com/users?limit=10");

  if (!response.ok) {
    throw new Error("Erro ao buscar clientes");
  }

  const data: ClientsResponse = await response.json();

  return data;
}

export type CreateClient = Omit<Client, "id">;

export async function createClient(client: CreateClient): Promise<Client> {
  const response = await fetch("https://dummyjson.com/users/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(client),
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar cliente");
  }

  return response.json();
}
