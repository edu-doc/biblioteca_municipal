'use client';

import { useState, useEffect, useCallback } from 'react';
import MultasList from '../../components/MultasList';
import { getMultas } from '../../services/api';
import { Multa } from '../../types';

export default function MultasPage() {
  const [multas, setMultas] = useState<Multa[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMultas = useCallback(() => {
    setLoading(true);
    const token = localStorage.getItem('authToken');
    if (token) {
      getMultas(token)
        .then(setMultas)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, []);

  useEffect(() => {
    fetchMultas();
  }, [fetchMultas]);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">Gerenciamento de Multas</h1>
      <div className="rounded-lg bg-white p-6 shadow-md border border-gray-200">
        <MultasList multas={multas} loading={loading} onMultaPaga={fetchMultas} />
      </div>
    </div>
  );
}