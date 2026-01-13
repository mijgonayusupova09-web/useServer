"use server";

export type Todo = {
    id: number;
    name: string;
    status: boolean;
};

let todos: Todo[] = [
    { id: 1, name: "Mijgona", status: true },
    { id: 2, name: "Ramziya", status: false },
    { id: 3, name: "Zainab", status: true },
    { id: 4, name: "Ali", status: false },


];

export async function getTodos() {
    return todos;
}

export async function addTodo(name: string, status: boolean) {
    todos.push({ id: Date.now(), name, status });
}

export async function editTodo(id: number, name: string, status: boolean) {
    todos = todos.map(t => t.id === id ? { ...t, name, status } : t);
}

export async function deleteTodo(id: number) {
    todos = todos.filter(t => t.id !== id);
}
