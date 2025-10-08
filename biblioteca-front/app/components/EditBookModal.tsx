'use client';

import { useState, useEffect } from 'react';
import { Book, Category } from '../types';
import { updateBook, getCategories } from '../services/api';

type EditBookModalProps = {
  book: Book | null;
  onClose: () => void;
  onSuccess: () => void;
};

export default function EditBookModal({ book, onClose, onSuccess }: EditBookModalProps) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [categoriaId, setCategoriaId] = useState<number | ''>('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      getCategories(token).then(setCategories);
    }
  }, []);

  useEffect(() => {
    if (book) {
      setTitulo(book.titulo);
      setAutor(book.autor);
    }
  }, [book]);

  if (!book) return null;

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
      await updateBook(book.id, { titulo, autor, categoria_id: Number(categoriaId) }, token);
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
        <h2 className="text-xl font-semibold mb-4">Editar Livro</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label>Título</label>
            <input type="text" value={titulo} onChange={e => setTitulo(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 p-2" />
          </div>
          <div>
            <label>Autor</label>
            <input type="text" value={autor} onChange={e => setAutor(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 p-2" />
          </div>
          <div>
            <label>Categoria</label>
            <select value={categoriaId} onChange={e => setCategoriaId(Number(e.target.value))} required className="mt-1 block w-full rounded-md border-gray-300 p-2">
              <option value="" disabled>Selecione...</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.nome}</option>
              ))}
            </select>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end space-x-4 pt-4">
            <button type="button" onClick={onClose} className="bg-gray-200 px-4 py-2 rounded-md">Cancelar</button>
            <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-4 py-2 rounded-md disabled:opacity-50">
              {loading ? 'A Guardar...' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}