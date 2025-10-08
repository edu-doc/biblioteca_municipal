'use client';

import { useState } from 'react';
import { requestPasswordReset } from '../services/api';

export default function RequestPasswordResetForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await requestPasswordReset(email);
      setSuccess('Instruções enviadas! Por favor, verifique o seu e-mail.');
      setEmail('');
    } catch (err: any) {
      setError(err.message || 'Não foi possível enviar as instruções. Verifique o e-mail e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-lg bg-white p-8 shadow-md border border-gray-200">
      <div>
        <label htmlFor="email-recuperacao" className="block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          id="email-recuperacao"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2"
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full justify-center rounded-md bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? 'A Enviar...' : 'Enviar Instruções'}
      </button>
    </form>
  );
}