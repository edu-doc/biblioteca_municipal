# 📚 Biblioteca Municipal

Este repositório contém o código da aplicação **frontend** para o **Sistema de Gestão de Biblioteca Municipal**, desenvolvido para gerenciar o acervo, utilizadores e operações diárias de uma biblioteca.

## ✨ Funcionalidades

O sistema permite que os bibliotecários gerenciem as seguintes áreas (os caminhos referem-se à estrutura do dashboard):

* **Autenticação e Segurança:** Login, troca de senha inicial e recuperação de senha.
* **Livros (`/dashboard/livros`):** Gestão completa (CRUD) do acervo e visualização de status.
* **Categorias (`/dashboard/categorias`):** Gestão (CRUD) das categorias de livros.
* **Utilizadores (`/dashboard/usuarios`):** Cadastro (CRUD) de utilizadores e busca por CPF.
* **Empréstimos (`/dashboard/emprestimos`):** Registo de novos empréstimos e devoluções.
* **Multas (`/dashboard/multas`):** Listagem de multas e registo de pagamentos.
* **Relatórios (`/dashboard/relatorios`):** Lista de empréstimos em atraso.
* **Gerenciar Bibliotecários (Acesso Admin):** Cadastro de novos bibliotecários.

## 🛠️ Tecnologias

A aplicação `biblioteca-front` foi desenvolvida utilizando:

* **Framework:** Next.js (App Router)
* **Linguagem:** TypeScript
* **Estilização:** Tailwind CSS
* **Outros:** `react-imask` para formatação de inputs (CPF, Telefone).

## 🚀 Configuração e Execução

### Pré-requisitos

* Node.js
* O Backend da API deve estar em execução e acessível.

### Passos

1.  **Navegue para a pasta do frontend:**
    ```bash
    cd biblioteca-front
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    # ou
    yarn install
    ```

3.  **Configure a URL da API:**
    Crie um ficheiro `.env.local` e defina a variável de ambiente:
    ```
    NEXT_PUBLIC_API_URL=http://<SEU_BACKEND_URL>/api/v1 
    ```
    > *A aplicação espera encontrar a API através desta variável.*

4.  **Execute o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    A aplicação será iniciada em [http://localhost:8080](http://localhost:8080).
