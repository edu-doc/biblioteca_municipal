'use client';

import { useState } from 'react';
import { createBibliotecario } from '../services/api';

export default function CreateBibliotecarioForm() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senhaProvisoria, setSenhaProvisoria] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await createBibliotecario({
        nome,
        email,
        senha_provisoria: senhaProvisoria,
      });
      setSuccess(`Bibliotecário cadastrado com sucesso!`);
      
      setNome('');
      setEmail('');
      setSenhaProvisoria('');

    } catch (err: any) {
      setError(err.message || 'Erro ao cadastrar bibliotecário.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="nome" className="block text-sm font-medium text-gray-700">
          Nome Completo
        </label>
        <input
          type="text"
          id="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          required
        />
      </div>
      <div>
        <label htmlFor="email-cadastro" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email-cadastro"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          required
        />
      </div>
      {/* --- NOVO CAMPO ADICIONADO --- */}
      <div>
        <label htmlFor="senha-provisoria" className="block text-sm font-medium text-gray-700">
          Senha Provisória
        </label>
        <input
          type="password"
          id="senha-provisoria"
          value={senhaProvisoria}
          onChange={(e) => setSenhaProvisoria(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
          required
        />
      </div>
      {/* --- FIM DO NOVO CAMPO --- */}

      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-600 font-semibold">{success}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? 'Cadastrando...' : 'Cadastrar'}
      </button>
    </form>
  );
}