'use client';

import Link from 'next/link';
import { User } from '../types';
import { deleteUser } from '../services/api';

type UsersListProps = {
  users: User[];
  loading: boolean;
  onEdit: (user: User) => void;
  onDeleteSuccess: () => void;
};

export default function UsersList({ users, loading, onEdit, onDeleteSuccess }: UsersListProps) {

  const handleDelete = async (id: number, name: string) => {

    if (!confirm(`Tem a certeza de que deseja apagar esse usuário "${name}"?`)) return;
        
        const token = localStorage.getItem('authToken');
        if (!token) return;
    
        try {
          await deleteUser(id, token);
          alert('Usuário apagado com sucesso.');
          onDeleteSuccess();
        } catch (err: any) {
          alert(`Erro: ${err.message}`);
        }
  };

  if (loading) return <p>A carregar utilizadores...</p>;
  if (users.length === 0) return <p>Nenhum utilizador cadastrado.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Nome</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.nome}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.email}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                <button onClick={() => onEdit(user)} className="text-indigo-600 hover:text-indigo-900">Editar</button>
                <button onClick={() => handleDelete(user.id, user.nome)} className="text-red-600 hover:text-red-900">Apagar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}