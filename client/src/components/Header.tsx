import { NavLink, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export const Header = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout(): Promise<void> {
    await logout();
    navigate('/login');
  }

  return (
    <header className="bg-blue-950 text-white shadow-md">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-center text-xl font-bold md:text-left">
          iRepair
          <span className="text-xl font-light">
            &nbsp; Assistência Técnica
          </span>
        </h1>

        <nav className="flex flex-wrap justify-center gap-2 text-sm font-semibold">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded px-3 py-2 transition-colors ${
                isActive ? 'bg-blue-600' : 'hover:bg-blue-900'
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/clients"
            className={({ isActive }) =>
              `rounded px-3 py-2 transition-colors ${
                isActive ? 'bg-blue-600' : 'hover:bg-blue-900'
              }`
            }
          >
            Clientes
          </NavLink>

          <NavLink
            to="/service-orders"
            className={({ isActive }) =>
              `rounded px-3 py-2 transition-colors ${
                isActive ? 'bg-blue-600' : 'hover:bg-blue-900'
              }`
            }
          >
            Ordens de Serviço
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded px-3 py-2 transition-colors hover:bg-blue-900"
          >
            Sair
          </button>
        </nav>
      </div>
    </header>
  );
};