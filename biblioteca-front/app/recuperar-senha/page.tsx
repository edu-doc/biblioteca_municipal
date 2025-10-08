import Link from 'next/link';
import RequestPasswordResetForm from '../components/RequestPasswordResetForm';

export default function RecuperarSenhaPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="w-full max-w-md">
        <h1 className="mb-4 text-center text-3xl font-bold">
          Recuperar Senha
        </h1>
        <p className="mb-8 text-center text-gray-600">
          Introduza o seu e-mail para receber as instruções de recuperação.
        </p>
        <RequestPasswordResetForm />
        
        <div className="mt-6 text-center">
          <Link href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            &larr; Voltar para o Login
          </Link>
        </div>
      </div>
    </main>
  );
}