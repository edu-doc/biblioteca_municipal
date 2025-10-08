'use client';

import { Category } from '../types';
import { deleteCategory } from '../services/api';

type CategoriesListProps = {
  categories: Category[];
  loading: boolean;
  onDeleteSuccess: () => void;
  onEdit: (category: Category) => void;
};

export default function CategoriesList({ categories, loading, onDeleteSuccess, onEdit }: CategoriesListProps) {

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Tem a certeza de que deseja apagar a categoria "${name}"?`)) {
      return;
    }
    const token = localStorage.getItem('authToken');
    if (!token) {
      alert('Sessão inválida');
      return;
    }

    try {
      await deleteCategory(id, token);
      alert('Categoria apagada com sucesso!');
      onDeleteSuccess();
    } catch (err: any) {
      alert(`Erro: ${err.message}`);
    }
  };

  if (loading) return <p>A carregar categorias...</p>;
  if (categories.length === 0) return <p>Nenhuma categoria cadastrada.</p>;

  return (
    <div className="overflow-hidden rounded-md border border-gray-200">
      <ul role="list" className="divide-y divide-gray-200">
        {categories.map((category) => (
          <li key={category.id} className="px-4 py-3 flex justify-between items-center">
            <span className="text-sm">{category.nome}</span>
            <div className="space-x-2">
              <button
                onClick={() => onEdit(category)}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(category.id, category.nome)}
                className="text-sm font-medium text-red-600 hover:text-red-800"
              >
                Apagar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}