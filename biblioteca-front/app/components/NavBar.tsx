'use client';

import { useEffect, useState } from 'react';
import { logout } from '../services/api';
import Link from 'next/link';

export default function Navbar() {
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role);
  }, []);

  const handleLogout = async () => {
    console.log("Botão de logout clicado.");

    const token = localStorage.getItem('authToken');
    
    if (token) {
      try {
        await logout(token);
        console.log("Logout no servidor realizado com sucesso.");
      } catch (error) {
        console.error("Falha ao fazer logout no servidor (isto é esperado se o token já for inválido):", error);
      }
    }

    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
    window.location.href = '/';
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex">
            <Link href="/dashboard" className="flex flex-shrink-0 items-center">
              <h1 className="text-xl font-bold text-indigo-600">
                Biblioteca Municipal
              </h1>
            </Link>
            <div className="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8">
              <Link
                href="/dashboard/categorias"
                className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
              >
                Categorias
              </Link>
              <Link
                href="/dashboard/livros"
                className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
              >
                Livros
              </Link>
              <Link
                href="/dashboard/usuarios"
                className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
              >
                Usuários
              </Link>
              <Link
                href="/dashboard/emprestimos"
                className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
              >
                Empréstimos
              </Link>
              <Link
                href="/dashboard/multas"
                className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
              >
                Multas
              </Link>
              <Link
                href="/dashboard/relatorios"
                className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
              >
                Relatórios
              </Link>
              {userRole === 'admin' && (
                <Link
                  href="/dashboard/gerenciar-bibliotecarios"
                  className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
                >
                  Bibliotecários
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center">
            <button
              onClick={handleLogout}
              className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}