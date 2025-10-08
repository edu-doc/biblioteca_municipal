'use client';

import { Multa } from '../types';
import { pagarMulta } from '../services/api';

type MultasListProps = {
  multas: Multa[];
  loading: boolean;
  onMultaPaga: () => void;
};

export default function MultasList({ multas, loading, onMultaPaga }: MultasListProps) {

  const handlePagar = async (multaId: number) => {
    if (!confirm('Confirmar o pagamento desta multa?')) return;

    const token = localStorage.getItem('authToken');
    if (!token) {
      alert('Sessão inválida.');
      return;
    }

    try {
      await pagarMulta(multaId, token);
      alert('Multa paga com sucesso!');
      onMultaPaga();
    } catch (error) {
      alert('Erro ao processar o pagamento.');
      console.error(error);
    }
  };

  if (loading) return <p>A carregar multas...</p>;
  if (multas.length === 0) return <p>Nenhuma multa encontrada.</p>;

  return (
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Utilizador</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Livro</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Valor</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ações</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {multas.map((multa) => (
          <tr key={multa.id}>
            <td className="px-6 py-4 whitespace-nowrap text-sm">{multa.emprestimo.usuario.nome}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">{multa.emprestimo.livro.titulo}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">R$ {multa.valor}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
              <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${ multa.status === 'pendente' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800' }`}>
                {multa.status}
              </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm">
              {multa.status === 'pendente' && (
                <button
                  onClick={() => handlePagar(multa.id)}
                  className="rounded-md bg-green-600 px-3 py-1 text-white hover:bg-green-700"
                >
                  Pagar
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}