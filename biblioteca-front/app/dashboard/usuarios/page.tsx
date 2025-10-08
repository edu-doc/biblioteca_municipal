'use client';

import { useState, useEffect, useCallback } from 'react';
import { getUsers } from '../../services/api';
import CreateUserForm from '../../components/CreateUserForm';
import UsersList from '../../components/UsersList';
import EditUserModal from '../../components/EditUserModal';
import { User } from '../../types';

export default function UsuariosPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const fetchUsers = useCallback(() => {
    setLoading(true);
    const token = localStorage.getItem('authToken');
    if (token) {
      getUsers(token)
        .then(setUsers)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSuccess = () => {
    setEditingUser(null);
    fetchUsers();
  };

  return (
    <>
      <div className="space-y-8">
        <h1 className="text-2xl font-bold text-gray-800">Gerenciamento de Utilizadores</h1>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="rounded-lg bg-white p-6 shadow-md">
              <h2 className="text-xl font-semibold mb-4">Cadastrar Novo Utilizador</h2>
              <CreateUserForm onUserCreated={fetchUsers} />
            </div>
          </div>
          <div className="lg:col-span-2">
             <div className="rounded-lg bg-white p-6 shadow-md">
               <h2 className="text-xl font-semibold mb-4">Utilizadores Cadastrados</h2>
              <UsersList
                users={users}
                loading={loading}
                onEdit={setEditingUser}
                onDeleteSuccess={fetchUsers}
              />
             </div>
          </div>
        </div>
      </div>

      <EditUserModal
        user={editingUser}
        onClose={() => setEditingUser(null)}
        onSuccess={handleSuccess}
      />
    </>
  );
}