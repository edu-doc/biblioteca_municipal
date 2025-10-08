'use client';

import { useState } from 'react';
import { createUser } from '../services/api';
import { useIMask } from 'react-imask';

type CreateUserFormProps = {
  onUserCreated: () => void;
};

export default function CreateUserForm({ onUserCreated }: CreateUserFormProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const { ref: cpfRef, value: cpf } = useIMask({
    mask: '000.000.000-00',
  });
  
  const { ref: telefoneRef, value: telefone } = useIMask({
    mask: '(00) 00000-0000',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const token = localStorage.getItem('authToken');
    if (!token) {
      setError('Sessão expirada. Faça login novamente.');
      setLoading(false);
      return;
    }

    try {
      await createUser({ nome, email, cpf, telefone }, token);
      setSuccess(`Utilizador cadastrado com sucesso!`);
      setNome('');
      setEmail('');
      onUserCreated();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="user-nome" className="block text-sm font-medium text-gray-700">Nome</label>
        <input id="user-nome" type="text" value={nome} onChange={e => setNome(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" />
      </div>
      <div>
        <label htmlFor="user-email" className="block text-sm font-medium text-gray-700">Email</label>
        <input id="user-email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" />
      </div>
      
      <div>
        <label htmlFor="user-cpf" className="block text-sm font-medium text-gray-700">CPF</label>
        <input
          id="user-cpf"
          type="text"
          ref={cpfRef as React.RefObject<HTMLInputElement>}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        />
      </div>

      <div>
        <label htmlFor="user-telefone" className="block text-sm font-medium text-gray-700">Telefone</label>
        <input
          id="user-telefone"
          type="text"
          ref={telefoneRef as React.RefObject<HTMLInputElement>}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}

      <button type="submit" disabled={loading} className="w-full justify-center rounded-md bg-indigo-600 py-2 text-white hover:bg-indigo-700 disabled:opacity-50">
        {loading ? 'Cadastrando...' : 'Cadastrar Usuário'}
      </button>
    </form>
  );
}