import { Link } from 'react-router';

export const NotFoundPage = () => {
  return (
    <main className="mx-auto mt-16 max-w-5xl p-4 text-center">
      <h2 className="text-2xl font-bold text-zinc-800">Página não encontrada</h2>
      <Link
        to="/"
        className="mt-4 inline-block font-semibold text-blue-700 hover:text-blue-900"
      >
        Voltar ao dashboard
      </Link>
    </main>
  );
};
