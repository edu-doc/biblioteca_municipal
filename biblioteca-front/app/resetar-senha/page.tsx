// edu-doc/biblioteca_municipal/biblioteca_municipal-3586bc7b8fe921379536f38e8736a13cbc8b91e8/biblioteca-front/app/resetar-senha/page.tsx

import Link from 'next/link'; // Importe o Link
import ResetPasswordForm from '../components/ResetPasswordForm';

export default function ResetarSenhaPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="w-full max-w-md">
        <h1 className="mb-8 text-center text-3xl font-bold">
          Definir Nova Senha
        </h1>
        <ResetPasswordForm />

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            &larr; Voltar para o Login
          </Link>
        </div>
      </div>
    </main>
  );
}