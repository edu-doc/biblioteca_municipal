'use client';

import { useState, useEffect, useCallback } from 'react';
import { getBooks } from '../../services/api';
import CreateBookForm from '../../components/CreateBookForm';
import BooksList from '../../components/BooksList';
import EditBookModal from '../../components/EditBookModal';
import { Book } from '../../types';

export default function LivrosPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const fetchBooks = useCallback(() => {
    setLoading(true);
    const token = localStorage.getItem('authToken');
    if (token) {
      getBooks(token)
        .then(setBooks)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleSuccess = () => {
    setEditingBook(null);
    fetchBooks();
  };

  return (
    <>
      <div className="space-y-8">
        <h1 className="text-2xl font-bold text-gray-800">Gerenciamento de Livros</h1>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="rounded-lg bg-white p-6 shadow-md">
              <h2 className="text-xl font-semibold mb-4">Adicionar Novo Livro</h2>
              <CreateBookForm onBookCreated={fetchBooks} />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-lg bg-white p-6 shadow-md">
              <h2 className="text-xl font-semibold mb-4">Acervo da Biblioteca</h2>
              <BooksList
                books={books}
                loading={loading}
                onEdit={setEditingBook}
                onDeleteSuccess={fetchBooks}
              />
            </div>
          </div>
        </div>
      </div>

      <EditBookModal
        book={editingBook}
        onClose={() => setEditingBook(null)}
        onSuccess={handleSuccess}
      />
    </>
  );
}