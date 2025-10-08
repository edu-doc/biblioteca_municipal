'use client';

import { useState, useEffect } from 'react';
import { createBook, getCategories } from '../services/api';

type Category = {
  id: number;
  nome: string;
};

type CreateBookFormProps = {
  onBookCreated: () => void;
};

export default function CreateBookForm({ onBookCreated }: CreateBookFormProps) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [categoriaId, setCategoriaId] = useState<number | ''>('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      getCategories(token).then(setCategories).catch(console.error);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoriaId) {
      setError('Por favor, selecione uma categoria.');
      return;
    }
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
      await createBook({ titulo, autor, categoria_id: categoriaId }, token);
      setSuccess('Livro cadastrado com sucesso!');
      setTitulo('');
      setAutor('');
      setCategoriaId('');
      onBookCreated();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="titulo">Título</label>
        <input id="titulo" type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" />
      </div>
      <div>
        <label htmlFor="autor">Autor</label>
        <input id="autor" type="text" value={autor} onChange={(e) => setAutor(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" />
      </div>
      <div>
        <label htmlFor="categoria">Categoria</label>
        <select
          id="categoria"
          value={categoriaId}
          onChange={(e) => setCategoriaId(Number(e.target.value))}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        >
          <option value="" disabled>Selecione...</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nome}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}

      <button type="submit" disabled={loading} className="w-full justify-center rounded-md bg-indigo-600 py-2 text-white hover:bg-indigo-700 disabled:opacity-50">
        {loading ? 'A Adicionar...' : 'Adicionar Livro'}
      </button>
    </form>
  );
}