'use client';

import { useState } from 'react';
import { login } from './services/api';
import Link from 'next/link';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email, password);

      localStorage.setItem('authToken', data.token);
      localStorage.setItem('userId', data.user_id);
      localStorage.setItem('userRole', data.role);

      if (data.primeiro_acesso) {
        window.location.href = '/trocar-senha';
      } else if (data.role === 'admin') {
        window.location.href = '/dashboard/gerenciar-bibliotecarios';
      } else {
        window.location.href = '/dashboard';
      }
    } catch (err) {
      setError('E-mail ou senha inválidos.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4"> 
      
      <div className="w-full max-w-md"> 
        
        <h1 className="text-center text-4xl font-extrabold text-indigo-600 mb-8"> 
          Biblioteca Municipal
        </h1>
        
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-lg bg-white p-8 shadow-xl border border-gray-200"
        >
          
          <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                required
                autoComplete="email"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Senha
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                required
                autoComplete="current-password"
              />
            </div>

          <div className="text-sm">
            <Link href="/recuperar-senha" className="font-medium text-indigo-600 hover:text-indigo-500">
              Esqueceu a sua senha?
            </Link>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {loading ? 'Entrando...' : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}