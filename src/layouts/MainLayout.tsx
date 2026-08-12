import { Outlet } from 'react-router';
import { Header } from '../components/Header';

export const MainLayout = () => {
  return (
    <div className="min-h-screen bg-blue-50 pb-10">
      <Header />
      <Outlet />
    </div>
  );
};
