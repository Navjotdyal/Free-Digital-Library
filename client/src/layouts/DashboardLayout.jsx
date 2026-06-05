import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/dashboard/Sidebar';

const DashboardLayout = () => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;
  
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="flex max-w-[1600px] mx-auto">
      <Sidebar />
      <main className="flex-grow p-8 min-h-[calc(100vh-6rem)] overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
