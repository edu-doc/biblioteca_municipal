'use client';

import ChangePasswordForm from '../components/ChangePasswordForm';
import { logout } from '../services/api';

export default function ChangePasswordPage() {

  const handleLogout = async () => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        await logout(token);
      } catch (error) {
        console.error("Falha ao fazer logout no servidor:", error);
      }
    }
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userRole');
    window.location.href = '/';
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="w-full max-w-md">
        <h1 className="mb-8 text-center text-3xl font-bold">
          Trocar Senha Provisória
        </h1>
        <p className="mb-4 text-center text-gray-600">
          Por segurança, você precisa definir uma nova senha.
        </p>
        <ChangePasswordForm />

        <div className="mt-6 text-center">
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            Sair e voltar para o Login
          </button>
        </div>
      </div>
    </main>
  );
}