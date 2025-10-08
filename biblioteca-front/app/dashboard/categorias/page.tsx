'use client';

import { useState, useEffect, useCallback } from 'react';
import { getCategories } from '../../services/api';
import CreateCategoryForm from '../../components/CreateCategoryForm';
import CategoriesList from '../../components/CategoriesList';
import EditCategoryModal from '../../components/EditCategoryModal';
import { Category } from '../../types';

export default function CategoriasPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const fetchCategories = useCallback(() => {
    setLoading(true);
    const token = localStorage.getItem('authToken');
    if (token) {
      getCategories(token)
        .then(setCategories)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleSuccess = () => {
    setEditingCategory(null);
    fetchCategories();
  };

  return (
    <>
      <div className="space-y-8">
        <h1 className="text-2xl font-bold text-gray-800">Gerenciamento de Categorias</h1>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <div className="rounded-lg bg-white p-6 shadow-md border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">Adicionar Nova Categoria</h2>
              <CreateCategoryForm onCategoryCreated={fetchCategories} />
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="rounded-lg bg-white p-6 shadow-md border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-700 mb-4">Categorias Existentes</h2>
              <CategoriesList
                categories={categories}
                loading={loading}
                onDeleteSuccess={fetchCategories}
                onEdit={setEditingCategory}
              />
            </div>
          </div>
        </div>
      </div>
      
      <EditCategoryModal
        category={editingCategory}
        onClose={() => setEditingCategory(null)}
        onSuccess={handleSuccess}
      />
    </>
  );
}