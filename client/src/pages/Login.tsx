import axios from 'axios';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(email, senha);
      navigate('/');
    } catch (requestError: unknown) {
      if (axios.isAxiosError(requestError)) {
        setError(
          requestError.response?.data?.error ??
            'Não foi possível realizar o login.',
        );
      } else {
        setError('Não foi possível realizar o login.');
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-blue-50 p-4">
      <section className="w-full max-w-md border bg-white p-8 shadow-md">
        <h1 className="text-center text-2xl font-bold text-blue-950">
          iRepair
        </h1>

        <p className="mt-2 text-center text-zinc-600">
          Entre para acessar o sistema.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-4"
        >
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="E-mail"
            className="rounded border p-3"
            required
          />

          <input
            type="password"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            placeholder="Senha"
            className="rounded border p-3"
            required
          />

          {error && (
            <p className="border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 px-4 py-3 font-bold text-white hover:bg-blue-700 disabled:bg-zinc-400"
          >
            {isSubmitting ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </section>
    </main>
  );
}