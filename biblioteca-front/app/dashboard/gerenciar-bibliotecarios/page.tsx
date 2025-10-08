'use client';

import { useEffect } from 'react';
import CreateBibliotecarioForm from '../../components/CreateBibliotecarioForm';

export default function GerenciarBibliotecariosPage() {

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'admin') {
      window.location.href = '/dashboard';
    }
  }, []);


  return (
    <div className="rounded-lg bg-white p-6 shadow-md border border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Gerenciar Bibliotecários</h1>
          
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Cadastrar Novo Bibliotecário</h2>
          <CreateBibliotecarioForm />
        </div>
      </div>
    </div>
  );
}