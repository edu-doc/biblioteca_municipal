export type Book = {
  id: number;
  titulo: string;
  autor: string;
  status: 'disponivel' | 'emprestado';
};

export type User = {
  id: number;
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
};

type EmprestimoData = {
  livro_id: number;
  usuario_id: number;
  senha: string;
};

export type Category = {
  id: number;
  nome: string;
};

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

export type Emprestimo = {
  id: number;
  data_emprestimo: string;
  data_limite_devolucao: string;
  livro: Book;
  usuario: User;
};

type EmprestimoInfo = {
  id: number;
  livro: Book;
  usuario: User;
};

export type Multa = {
  id: number;
  valor: string;
  status: 'pendente' | 'pago';
  emprestimo: EmprestimoInfo;
};