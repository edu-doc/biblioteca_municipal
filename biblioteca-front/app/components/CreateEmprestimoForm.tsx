'use client';

import { useState, useEffect } from 'react';
import { createEmprestimo, findUserByCpf, getBooks } from '../services/api';
import { User } from '../types';
import { Book } from '../types';
import { useIMask } from 'react-imask';

type CreateEmprestimoFormProps = {
  onEmprestimoCreated: () => void;
};

export default function CreateEmprestimoForm({ onEmprestimoCreated }: CreateEmprestimoFormProps) {
  const [livroId, setLivroId] = useState<number | ''>('');
  const [senha, setSenha] = useState('');
  const [foundUser, setFoundUser] = useState<User | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [availableBooks, setAvailableBooks] = useState<Book[]>([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);

  const { ref: cpfRef, value: cpf, setValue: setCpfValue } = useIMask({
    mask: '000.000.000-00',
  });

  const fetchAvailableBooks = () => {
    const token = localStorage.getItem('authToken');
    if (token) {
      getBooks(token)
        .then((allBooks) => {
          setAvailableBooks(allBooks.filter((book: Book) => book.status === 'disponivel'));
        })
        .catch(console.error);
    }
  };

  useEffect(() => {
    fetchAvailableBooks();
  }, []);

  const handleSearchUser = async () => {
    setError('');
    setSuccess('');
    setSearching(true);
    setFoundUser(null);
    const token = localStorage.getItem('authToken');

    if (token && cpf) {
      try {
        const user = await findUserByCpf(cpf, token);
        setFoundUser(user);
      } catch (err) {
        setError('Nenhum utilizador encontrado com este CPF.');
      } finally {
        setSearching(false);
      }
    } else {
      setSearching(false);
    }
  };

  const handleBookSelect = (selectedId: number | '') => {
    setLivroId(selectedId);
    if (selectedId === '') {
      setSelectedBook(null);
    } else {
      const book = availableBooks.find(b => b.id === selectedId);
      setSelectedBook(book || null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!livroId || !foundUser) {
      setError('Por favor, selecione o livro e encontre um utilizador válido.');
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
      await createEmprestimo({ livro_id: livroId, usuario_id: foundUser.id, senha }, token);
      setSuccess('Empréstimo registado com sucesso!');
      
      setLivroId('');
      setFoundUser(null);
      setSelectedBook(null);
      setCpfValue('');
      setSenha('');
      
      onEmprestimoCreated();
      fetchAvailableBooks();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="livro" className="block text-sm font-medium text-gray-700">Livro Disponível</label>
        <select 
          id="livro" 
          value={livroId} 
          onChange={(e) => handleBookSelect(e.target.value ? Number(e.target.value) : '')} 
          required 
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        >
          <option value="" disabled>Selecione um livro...</option>
          {availableBooks.map((book) => (
            <option key={book.id} value={book.id}>{book.titulo}</option>
          ))}
        </select>
      </div>

      {selectedBook && (
        <div className="rounded-md bg-blue-50 p-4 border border-blue-200 text-sm">
          <p className="font-medium text-blue-800">Detalhes do Livro:</p>
          <p className="text-blue-700"><b>Autor:</b> {selectedBook.autor}</p>
        </div>
      )}

      <div>
        <label htmlFor="cpf-busca" className="block text-sm font-medium text-gray-700">CPF do Utilizador</label>
        <div className="mt-1 flex rounded-md shadow-sm">
          <input
            type="text"
            id="cpf-busca"
            ref={cpfRef as React.RefObject<HTMLInputElement>}
            required
            className="block w-full min-w-0 flex-1 rounded-none rounded-l-md border-gray-300 p-2"
            placeholder="000.000.000-00"
          />
          <button
            type="button"
            onClick={handleSearchUser}
            disabled={searching}
            className="inline-flex items-center rounded-r-md border border-l-0 border-gray-300 bg-gray-50 px-3 text-sm text-gray-500 hover:bg-gray-100 disabled:opacity-50"
          >
            {searching ? '...' : 'Buscar'}
          </button>
        </div>
      </div>

      {foundUser && (
        <div className="rounded-md bg-green-50 p-4 border border-green-200 text-sm">
          <p className="font-medium text-green-800">Utilizador Encontrado:</p>
          <p className="text-green-700"><b>Nome:</b> {foundUser.nome}</p>
          <p className="text-green-700"><b>Email:</b> {foundUser.email}</p>
        </div>
      )}

      <div>
        <label htmlFor="senha-emprestimo" className="block text-sm font-medium text-gray-700">Senha de Empréstimo do Utilizador</label>
        <input id="senha-emprestimo" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2" />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}

      <button type="submit" disabled={loading || !foundUser || !selectedBook} className="w-full justify-center rounded-md bg-indigo-600 py-2 text-white hover:bg-indigo-700 disabled:opacity-50">
        {loading ? 'A Registar...' : 'Registar Empréstimo'}
      </button>
    </form>
  );
}