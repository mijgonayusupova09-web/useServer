"use client";

import { useState } from "react";
import { Modal, Button, Input, Switch, Typography, Space } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useTheme } from "@/components/ui/animated-theme-toggler";
import { addTodo, deleteTodo, editTodo, Todo } from "./action";

const { Title, Text } = Typography;

export default function TodoClient({ todos }: { todos: Todo[] }) {
  const { isDark } = useTheme();
  const [data, setData] = useState<Todo[]>(todos);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [status, setStatus] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) return;
    if (editId) {
      await editTodo(editId, name, status);
      setData(data.map(t => t.id === editId ? { ...t, name, status } : t));
    } else {
      await addTodo(name, status);
      setData([...data, { id: Date.now(), name, status }]);
    }
    setOpen(false);
    setEditId(null);
    setName("");
    setStatus(false);
  };

  const handleDelete = async (id: number) => {
    await deleteTodo(id);
    setData(data.filter(t => t.id !== id));
  };

  const toggleStatus = async (todo: Todo) => {
    await editTodo(todo.id, todo.name, !todo.status);
    setData(data.map(t => t.id === todo.id ? { ...t, status: !t.status } : t));
  };

  return (
    <div className={`min-h-screen p-10 ${isDark ? "bg-neutral-900" : "bg-gray-50"}`}>
      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <Title level={2} className={isDark ? "text-white" : "text-gray-900"}>Todos</Title>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setOpen(true); setEditId(null); setName(""); setStatus(false); }}>
            New Todo
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {data.map(todo => (
            <div
              key={todo.id}
              className={`rounded-xl shadow-lg p-5 transition-all hover:shadow-2xl hover:scale-105
                ${isDark ? "bg-neutral-800 text-white" : "bg-white text-gray-900"}`}
            >
              <div className="flex justify-between items-center mb-3">
                <div>
                  <Text strong className="text-lg">{todo.name}</Text>
                  <span className={`mt-1 inline-block px-3 py-1 rounded-full text-xs font-medium
                    ${todo.status
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"}`}
                  >
                    {todo.status ? "Active" : "Inactive"}
                  </span>
                </div>
                <Space>
                  <Button size="small" type="primary" icon={<EditOutlined />} onClick={() => { setEditId(todo.id); setName(todo.name); setStatus(todo.status); setOpen(true); }} />
                  <Button size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(todo.id)} />
                  <Button size="small" className="bg-yellow-400 text-white hover:bg-yellow-500" onClick={() => toggleStatus(todo)}>
                    {todo.status ? "Inactivate" : "Activate"}

                  </Button>
                </Space>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Modal
        open={open}
        footer={null}
        centered
        onCancel={() => setOpen(false)}
      >
        <div className="space-y-5">
          <Title level={4}>{editId ? "Edit Todo" : "New Todo"}</Title>
          <Input value={name} onChange={e => setName(e.target.value)} placeholder="Task name" />
          <div className="flex justify-between items-center">
            <Text>Status</Text>
            <Switch checked={status} onChange={setStatus} />
          </div>
          <Button type="primary" block onClick={handleSave}>
            Save
          </Button>
        </div>
      </Modal>
    </div>
  );
}
