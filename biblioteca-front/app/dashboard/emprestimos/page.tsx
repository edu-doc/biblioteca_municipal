'use client';

import { useState, useEffect, useCallback } from 'react';
import CreateEmprestimoForm from '../../components/CreateEmprestimoForm';
import EmprestimosList from '../../components/EmprestimosList';
import { Emprestimo } from '../../types';
import { getEmprestimos } from '../../services/api';

export default function EmprestimosPage() {
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);
  const [loading, setLoading] = useState(true);
  
  const fetchAllData = useCallback(() => {
    setLoading(true);
    const token = localStorage.getItem('authToken');
    if (token) {
      getEmprestimos(token)
        .then(setEmprestimos)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Gerenciamento de Empréstimos</h1>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <div className="rounded-lg bg-white p-6 shadow-md border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Registar Novo Empréstimo</h2>
            
            <CreateEmprestimoForm onEmprestimoCreated={fetchAllData} />
          </div>
        </div>
        <div className="lg:col-span-2">
           <div className="rounded-lg bg-white p-6 shadow-md border border-gray-200">
             <h2 className="text-xl font-semibold text-gray-700 mb-4">Empréstimos Ativos</h2>
             <EmprestimosList emprestimos={emprestimos} loading={loading} onDevolucao={fetchAllData} />
           </div>
        </div>
      </div>
    </div>
  );
}