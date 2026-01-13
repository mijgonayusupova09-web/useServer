"use server";

export type User = {
  id: string;
  name: string;
  status: boolean;
};

const API = "https://6939486cc8d59937aa0725dd.mockapi.io/users";

export async function getUsers(): Promise<User[]> {
  const res = await fetch(API);
  return res.json();
}

export async function addUser(name: string, status: boolean) {
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, status }),
  });
}

export async function editUser(id: string, name: string, status: boolean) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, status }),
  });
}

export async function deleteUser(id: string) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
}
