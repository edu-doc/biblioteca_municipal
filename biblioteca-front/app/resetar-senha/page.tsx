import ResetPasswordForm from '../components/ResetPasswordForm';

export default function ResetarSenhaPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="w-full max-w-md">
        <h1 className="mb-8 text-center text-3xl font-bold">
          Definir Nova Senha
        </h1>
        <ResetPasswordForm />
      </div>
    </main>
  );
}