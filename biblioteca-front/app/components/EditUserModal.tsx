'use client';

import { useState, useEffect } from 'react';
import { User } from '../types';
import { updateUser } from '../services/api';
import { useIMask } from 'react-imask';

type EditUserModalProps = {
  user: User | null;
  onClose: () => void;
  onSuccess: () => void;
};

export default function EditUserModal({ user, onClose, onSuccess }: EditUserModalProps) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { ref: cpfRef, setValue: setCpfValue } = useIMask({ mask: '000.000.000-00' });
  const { ref: telefoneRef, setValue: setTelefoneValue } = useIMask({ mask: '(00) 00000-0000' });

  useEffect(() => {
    if (user) {
      setNome(user.nome);
      setEmail(user.email);
      setCpfValue(user.cpf);
      setTelefoneValue(user.telefone || ''); 
    }
  }, [user, setCpfValue, setTelefoneValue]);

  if (!user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const token = localStorage.getItem('authToken');
    if (!token) {
      setError('Sessão inválida.');
      setLoading(false);
      return;
    }

    try {
      // @ts-ignore
      const updatedData = { nome, email, cpf: cpfRef.current.value, telefone: telefoneRef.current.value };
      await updateUser(user.id, updatedData, token);
      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-xl z-50 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Editar Usuário</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="edit-user-nome">Nome</label>
            <input id="edit-user-nome" type="text" value={nome} onChange={e => setNome(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 p-2" />
          </div>
          <div>
            <label htmlFor="edit-user-email">Email</label>
            <input id="edit-user-email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 p-2" />
          </div>
          <div>
            <label htmlFor="edit-user-cpf">CPF</label>
            <input id="edit-user-cpf" type="text" ref={cpfRef as React.RefObject<HTMLInputElement>} required className="mt-1 block w-full rounded-md border-gray-300 p-2" />
          </div>
          <div>
            <label htmlFor="edit-user-telefone">Telefone</label>
            <input id="edit-user-telefone" type="text" ref={telefoneRef as React.RefObject<HTMLInputElement>} required className="mt-1 block w-full rounded-md border-gray-300 p-2" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end space-x-4 pt-4">
            <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md">Cancelar</button>
            <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded-md disabled:opacity-50">
              {loading ? 'A Guardar...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}