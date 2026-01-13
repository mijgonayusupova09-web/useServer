import { getUsers } from "./action";
import UserClient from "./user-client";


export default async function Page() {
  const users = await getUsers();
  return <UserClient users={users} />;
}
