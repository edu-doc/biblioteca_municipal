'use client';

import { useState, useEffect, useCallback } from 'react';
import { getEmprestimosAtrasados } from '../../services/api';
import { Emprestimo } from '../../types';

export default function RelatoriosPage() {
  const [atrasados, setAtrasados] = useState<Emprestimo[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAtrasados = useCallback(() => {
    setLoading(true);
    const token = localStorage.getItem('authToken');
    if (token) {
      getEmprestimosAtrasados(token)
        .then(setAtrasados)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, []);

  useEffect(() => {
    fetchAtrasados();
  }, [fetchAtrasados]);

  const calcularDiasAtraso = (dataLimite: string) => {
    const hoje = new Date();
    const dataDevolucao = new Date(dataLimite);
    hoje.setHours(0, 0, 0, 0);
    dataDevolucao.setHours(0, 0, 0, 0);
    
    const diferenca = hoje.getTime() - dataDevolucao.getTime();
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    return dias > 0 ? dias : 0;
  };

  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('pt-BR');

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Relatório de Empréstimos Atrasados</h1>
      
      <div className="rounded-lg bg-white p-6 shadow-md border border-gray-200">
        {loading ? (
          <p>A carregar relatório...</p>
        ) : atrasados.length === 0 ? (
          <p>Nenhum empréstimo em atraso no momento.</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Utilizador</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Livro</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prazo de Devolução</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dias em Atraso</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {atrasados.map((emprestimo) => (
                <tr key={emprestimo.id} className="bg-red-50 hover:bg-red-100">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{emprestimo.usuario.nome}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{emprestimo.livro.titulo}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-700">{formatDate(emprestimo.data_limite_devolucao)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-red-700">
                    {calcularDiasAtraso(emprestimo.data_limite_devolucao)} dias
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}