const API_URL = process.env.NEXT_PUBLIC_API_URL;

type BibliotecarioData = {
  nome: string;
  email: string;
  senha_provisoria: string;
};

type UserData = {
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
};

type BookData = {
  titulo: string;
  autor: string;
  categoria_id: number;
};

type EmprestimoData = {
  livro_id: number;
  usuario_id: number;
  senha: string;
};

export const login = async (email: string, password: string) => {
  const response = await fetch(`${API_URL}/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session: { email, password } }),
  });

  if (!response.ok) {
    throw new Error('Falha na autenticação');
  }
  return response.json();
};

export const getBooks = async (token: string) => {
    const response = await fetch(`${API_URL}/livros`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': token,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Não foi possível buscar os livros');
    }
    return response.json();
}

export const changePassword = async (userId: string, password: string) => {
  const token = localStorage.getItem('authToken');
  if (!token) {
    throw new Error('Token não encontrado');
  }

  const response = await fetch(`${API_URL}/bibliotecarios/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ bibliotecario: { password } }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors || 'Erro ao alterar a senha');
  }

  return response.json();
};

export const logout = async (token: string) => {
  const response = await fetch(`${API_URL}/sessions`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token }),
  });

  if (response.status >= 300) {
    throw new Error('Falha no logout');
  }

};

export const createBibliotecario = async (bibliotecarioData: BibliotecarioData) => {
  const token = localStorage.getItem('authToken');
  if (!token) {
    throw new Error('Acesso não autorizado');
  }

  const response = await fetch(`${API_URL}/bibliotecarios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ bibliotecario: bibliotecarioData }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    const firstError = Object.values(errorData.errors)[0] as string[];
    throw new Error(firstError[0] || 'Ocorreu um erro');
  }

  return response.json();
};

export const getUsers = async (token: string) => {
  const response = await fetch(`${API_URL}/usuarios`, {
    headers: { 'Authorization': token },
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error('Falha ao buscar usuários');
  }
  return response.json();
};

export const createUser = async (userData: UserData, token: string) => {
  const response = await fetch(`${API_URL}/usuarios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ usuario: userData }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    const firstError = Object.values(errorData.errors)[0] as string[];
    throw new Error(firstError[0] || 'Ocorreu um erro ao criar usuário');
  }
  return response.json();
};

export const getCategories = async (token: string) => {
  const response = await fetch(`${API_URL}/categorias`, {
    headers: { 'Authorization': token },
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error('Falha ao buscar categorias');
  }
  return response.json();
};

export const createBook = async (bookData: BookData, token: string) => {
  const response = await fetch(`${API_URL}/livros`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ livro: { ...bookData, status: 'disponivel' } }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors?.titulo || 'Erro ao criar livro');
  }
  return response.json();
};

export const createCategory = async (nome: string, token: string) => {
  const response = await fetch(`${API_URL}/categorias`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ categoria: { nome } }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors?.nome[0] || 'Erro ao criar categoria');
  }
  return response.json();
};

export const createEmprestimo = async (emprestimoData: EmprestimoData, token: string) => {
  const response = await fetch(`${API_URL}/emprestimos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ emprestimo: emprestimoData }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors || 'Não foi possível registrar o empréstimo');
  }
  return response.json();
};

export const getEmprestimos = async (token: string) => {
  const response = await fetch(`${API_URL}/emprestimos`, {
    headers: { 'Authorization': token },
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error('Falha ao buscar empréstimos');
  }
  return response.json();
};

export const findUserByCpf = async (cpf: string, token: string) => {
  const response = await fetch(`${API_URL}/usuarios/find_by_cpf/${cpf}`, {
    headers: { 'Authorization': token },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Utilizador não encontrado');
  }
  return response.json();
};

export const devolverLivro = async (emprestimoId: number, token: string) => {
  const response = await fetch(`${API_URL}/emprestimos/${emprestimoId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors || 'Não foi possível registar a devolução');
  }
  
  return true;
};

export const getMultas = async (token: string) => {
  const response = await fetch(`${API_URL}/multas`, {
    headers: { 'Authorization': token },
    cache: 'no-store',
  }
);

  if (!response.ok) {
    throw new Error('Falha ao buscar multas');
  }
  return response.json();
};

export const pagarMulta = async (multaId: number, token: string) => {
  const response = await fetch(`${API_URL}/multas/${multaId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ multa: { status: 'pago' } }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors || 'Não foi possível atualizar a multa');
  }
  return response.json();
};

export const getEmprestimosAtrasados = async (token: string) => {
  const response = await fetch(`${API_URL}/emprestimos/atrasados`, {
    headers: { 'Authorization': token },
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error('Falha ao buscar empréstimos atrasados');
  }
  return response.json();
};

export const deleteCategory = async (id: number, token: string) => {
  const response = await fetch(`${API_URL}/categorias/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': token },
  });

  if (!response.ok) {
    throw new Error('Não foi possível apagar a categoria. Verifique se ela não está a ser utilizada por um livro.');
  }
  return true;
};

export const updateCategory = async (id: number, nome: string, token: string) => {
  const response = await fetch(`${API_URL}/categorias/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ categoria: { nome } }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors?.nome[0] || 'Erro ao atualizar a categoria');
  }
  return response.json();
};

export const updateUser = async (id: number, userData: Partial<UserData>, token: string) => {
  const response = await fetch(`${API_URL}/usuarios/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ usuario: userData }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    const firstError = Object.values(errorData.errors)[0] as string[];
    throw new Error(firstError[0] || 'Erro ao atualizar o utilizador');
  }
  return response.json();
};

export const deleteUser = async (id: number, token: string) => {
  const response = await fetch(`${API_URL}/usuarios/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': token },
  });

  if (!response.ok) {
    throw new Error('Não foi possível apagar o utilizador. Verifique se ele não tem empréstimos ativos.');
  }
  return true;
};

export const updateBook = async (id: number, bookData: Partial<BookData>, token: string) => {
  const response = await fetch(`${API_URL}/livros/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token,
    },
    body: JSON.stringify({ livro: bookData }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors?.titulo?.[0] || 'Erro ao atualizar o livro');
  }
  return response.json();
};

export const deleteBook = async (id: number, token: string) => {
  const response = await fetch(`${API_URL}/livros/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': token },
  });

  if (!response.ok) {
    throw new Error('Não foi possível apagar o livro. Verifique se ele não está em um empréstimo ativo.');
  }
  return true;
};

export const getUserLoanHistory = async (userId: string, token: string) => {
  const response = await fetch(`${API_URL}/usuarios/${userId}/emprestimos`, {
    headers: { 'Authorization': token },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Falha ao buscar o histórico de empréstimos');
  }
  return response.json();
};

export const requestPasswordReset = async (email: string) => {
  const response = await fetch(`${API_URL}/bibliotecarios/password`, { 
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      bibliotecario: { email }
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors?.[0] || 'Erro ao solicitar a recuperação de senha.');
  }

  return response.json();
};

export const resetPassword = async (token: string, password: string, passwordConfirmation: string) => {
  const response = await fetch(`${API_URL}/bibliotecarios/password`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      bibliotecario: {
        reset_password_token: token,
        password: password,
        password_confirmation: passwordConfirmation,
      }
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    // Pega o primeiro erro da lista para exibir
    const firstError = errorData.errors?.[0];
    throw new Error(firstError || 'Erro ao redefinir a senha.');
  }

  return response.json();
};

export const getMeusEmprestimosAtivos = async (cpf: string, senha: string) => {
  const response = await fetch(`${API_URL}/usuarios/emprestimos_ativos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cpf, senha }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.errors || 'Não foi possível buscar seus empréstimos.');
  }
  return response.json();
};

export const renovarEmprestimoPorId = async (emprestimoId: number) => {
  const response = await fetch(`${API_URL}/emprestimos/${emprestimoId}/renovar`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const errorData = await response.json();
    const errorMessage = Array.isArray(errorData.errors) ? errorData.errors[0] : errorData.errors;
    throw new Error(errorMessage || 'Não foi possível renovar o empréstimo.');
  }
  return response.json();
};
