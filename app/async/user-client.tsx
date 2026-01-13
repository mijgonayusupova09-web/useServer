"use client";

import React, { useState } from "react";
import { Modal, Button, Input, Switch, Typography, Space } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useTheme } from "@/components/ui/animated-theme-toggler";
import { addUser, deleteUser, editUser, User } from "./action";

const { Title, Text } = Typography;

export default function UserClient({ users: initialUsers }: { users: User[] }) {
  const { isDark } = useTheme();
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalName, setModalName] = useState("");
  const [modalStatus, setModalStatus] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);

  const saveUser = async () => {
    if (!modalName.trim()) return;
    setLoading(true);
    try {
      if (editId) {
        await editUser(editId, modalName, modalStatus);
        setUsers(users.map(u => u.id === editId ? { ...u, name: modalName, status: modalStatus } : u));
      } else {
        await addUser(modalName, modalStatus);
        const newUsers = await fetch("/api/sync/users").then(r => r.json()).catch(() => []);
        setUsers(newUsers);
      }
    } catch (err) {
      console.log(err);
    }
    setModalOpen(false);
    setEditId(null);
    setModalName("");
    setModalStatus(true);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    setLoading(true);
    try {
      await deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const toggleStatus = async (user: User) => {
    setLoading(true);
    try {
      await editUser(user.id, user.name, !user.status);
      setUsers(users.map(u => u.id === user.id ? { ...u, status: !u.status } : u));
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  const openEditModal = (user: User) => {
    setEditId(user.id);
    setModalName(user.name);
    setModalStatus(user.status);
    setModalOpen(true);
  };

  return (
    <div className={`min-h-screen p-6 flex justify-center items-start ${isDark ? "bg-neutral-900" : "bg-gray-50"}`}>
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <Title level={3} className={isDark ? "text-white" : "text-gray-900"}>Users</Title>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
            Add User
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {users.map(user => (
            <div
              key={user.id}
              className={`rounded-xl shadow-lg p-5 transition-all hover:shadow-2xl hover:scale-105 ${
                isDark ? "bg-neutral-800 text-white" : "bg-white text-gray-900"
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <Text strong className="text-lg">{user.name}</Text>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    user.status
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                  }`}
                >
                  {user.status ? "Active" : "Inactive"}
                </span>
              </div>
              <div className="flex gap-3">
                <Button size="small" type="primary" icon={<EditOutlined />} onClick={() => openEditModal(user)}>
                  Edit
                </Button>
                <Button size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(user.id)}>
                  Delete
                </Button>
                <Button size="small" className="bg-yellow-400 text-white hover:bg-yellow-500" onClick={() => toggleStatus(user)}>
                  Staus
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Modal
          title={editId ? "Edit User" : "Add User"}
          open={modalOpen}
          onOk={saveUser}
          onCancel={() => {
            setModalOpen(false);
            setEditId(null);
            setModalName("");
            setModalStatus(true);
          }}
          okText={editId ? "Save" : "Add"}
        >
          <Input placeholder="Enter name" value={modalName} onChange={(e) => setModalName(e.target.value)} className="mb-4" />
          <div className="flex justify-between items-center">
            <Text>Status</Text>
            <Switch checked={modalStatus} onChange={setModalStatus} />
          </div>
        </Modal>
      </div>
    </div>
  );
}
