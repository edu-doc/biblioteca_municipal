'use client';

import { Book } from '../types';
import { deleteBook } from '../services/api';

type BooksListProps = {
  books: Book[];
  loading: boolean;
  onEdit: (book: Book) => void;
  onDeleteSuccess: () => void;
};

export default function BooksList({ books, loading, onEdit, onDeleteSuccess }: BooksListProps) {

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Tem a certeza de que deseja apagar o livro "${title}"?`)) return;
    
    const token = localStorage.getItem('authToken');
    if (!token) return;

    try {
      await deleteBook(id, token);
      alert('Livro apagado com sucesso.');
      onDeleteSuccess();
    } catch (err: any) {
      alert(`Erro: ${err.message}`);
    }
  };

  if (loading) return <p>A carregar livros...</p>;
  if (books.length === 0) return <p>Nenhum livro cadastrado.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Título</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Autor</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{book.titulo}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">{book.autor}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${ book.status === 'disponivel' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800' }`}>
                  {book.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                <button onClick={() => onEdit(book)} className="text-indigo-600 hover:text-indigo-900">Editar</button>
                <button onClick={() => handleDelete(book.id, book.titulo)} className="text-red-600 hover:text-red-900">Apagar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}