import { getTodos } from "./action";
import TodoClient from "./todo-client";

export default async function Page() {
  const todos = await getTodos();
  return <TodoClient todos={todos} />;
}
