'use client';

import { Emprestimo } from '../types' 
import { devolverLivro } from '../services/api';

type EmprestimosListProps = {
  emprestimos: Emprestimo[];
  loading: boolean;
  onDevolucao: () => void;
};

export default function EmprestimosList({ emprestimos, loading, onDevolucao }: EmprestimosListProps) {
  
  const handleDevolucao = async (emprestimoId: number) => {
    if (!confirm('Tem a certeza de que deseja registar a devolução deste livro?')) {
      return;
    }

    const token = localStorage.getItem('authToken');
    if (!token) {
      alert('Sessão inválida. Por favor, faça login novamente.');
      return;
    }

    try {
      await devolverLivro(emprestimoId, token);
      alert('Devolução registada com sucesso!');
      onDevolucao();
    } catch (error) {
      console.error('Erro ao devolver o livro:', error);
      alert('Ocorreu um erro ao registar a devolução.');
    }
  };

  if (loading) {
    return <p className="text-center text-gray-500">A carregar empréstimos...</p>;
  }

  if (emprestimos.length === 0) {
    return <p className="text-center text-gray-500">Nenhum empréstimo ativo no momento.</p>;
  }

  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('pt-BR');

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Livro</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Utilizador</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Data do Empréstimo</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Prazo de Devolução</th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Ações</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {emprestimos.map((emprestimo) => (
            <tr key={emprestimo.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{emprestimo.livro.titulo}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{emprestimo.usuario.nome}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{formatDate(emprestimo.data_emprestimo)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-600">{formatDate(emprestimo.data_limite_devolucao)}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  onClick={() => handleDevolucao(emprestimo.id)}
                  className="rounded-md bg-blue-600 px-3 py-1 text-white shadow-sm hover:bg-blue-700"
                >
                  Devolver
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}