'use client';

import { useState } from 'react';
import { createCategory } from '../services/api';

type CreateCategoryFormProps = {
  onCategoryCreated: () => void;
};

export default function CreateCategoryForm({ onCategoryCreated }: CreateCategoryFormProps) {
  const [nome, setNome] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const token = localStorage.getItem('authToken');
    if (!token) {
      setError('Sessão inválida.');
      setLoading(false);
      return;
    }

    try {
      await createCategory(nome, token);
      setSuccess(`Categoria "${nome}" criada com sucesso!`);
      setNome('');
      onCategoryCreated();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="category-name" className="block text-sm font-medium text-gray-700">
          Nome da Categoria
        </label>
        <input
          id="category-name"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          placeholder="Ex: Ficção Científica"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full justify-center rounded-md bg-indigo-600 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? 'A Criar...' : 'Criar Categoria'}
      </button>
    </form>
  );
}