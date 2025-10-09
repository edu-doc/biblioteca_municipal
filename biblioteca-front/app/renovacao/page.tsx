'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useIMask } from 'react-imask';
import { getMeusEmprestimosAtivos, renovarEmprestimoPorId } from '../services/api';
import { Emprestimo } from '../types';

export default function RenovacaoPage() {
  const [senha, setSenha] = useState('');
  const [step, setStep] = useState(1);
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { ref: cpfRef, value: cpf } = useIMask({ mask: '000.000.000-00' });

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const data = await getMeusEmprestimosAtivos(cpf, senha);
      setEmprestimos(data);
      setStep(2);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRenovar = async (emprestimoId: number) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await renovarEmprestimoPorId(emprestimoId);
      setSuccess('Empréstimo renovado com sucesso! A lista foi atualizada.');
      const data = await getMeusEmprestimosAtivos(cpf, senha);
      setEmprestimos(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString('pt-BR');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50">
      <div className="w-full max-w-2xl">
        <h1 className="text-center text-3xl font-bold text-gray-800 mb-6">Renovação de Empréstimo</h1>
        
        {step === 1 && (
          <form onSubmit={handleAuthSubmit} className="space-y-6 rounded-lg bg-white p-8 shadow-md border">
            <p className="text-center text-gray-600">Para começar, informe seu CPF e sua senha de empréstimo.</p>
            <div>
              <label htmlFor="cpf" className="block text-sm font-medium text-gray-700">CPF</label>
              <input type="text" id="cpf" ref={cpfRef as React.RefObject<HTMLInputElement>} required className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm" />
            </div>
            <div>
              <label htmlFor="senha" className="block text-sm font-medium text-gray-700">Senha de Empréstimo</label>
              <input type="password" id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm" />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={loading} className="w-full justify-center rounded-md bg-indigo-600 py-2 text-white hover:bg-indigo-700 disabled:opacity-50">
              {loading ? 'Buscando...' : 'Buscar Meus Empréstimos'}
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="rounded-lg bg-white p-8 shadow-md border">
            <h2 className="text-xl font-semibold mb-4">Meus Empréstimos Ativos</h2>
            {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
            {success && <p className="text-sm text-green-600 mb-4">{success}</p>}
            {emprestimos.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {emprestimos.map(emp => (
                  <li key={emp.id} className="py-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-900">{emp.livro.titulo}</p>
                      <p className="text-sm text-gray-600">Devolver até: <span className="font-medium">{formatDate(emp.data_limite_devolucao)}</span></p>
                    </div>
                    <button onClick={() => handleRenovar(emp.id)} disabled={loading} className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700 disabled:opacity-50">
                      Renovar
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-600">Nenhum empréstimo ativo encontrado.</p>
            )}
            <button onClick={() => { setStep(1); setSenha(''); setError(''); setSuccess(''); }} className="mt-6 text-indigo-600 hover:text-indigo-800 text-sm">
              Pesquisar outro CPF
            </button>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm font-medium text-gray-600 hover:text-gray-800">
            &larr; Voltar para o Login
          </Link>
        </div>
      </div>
    </main>
  );
}