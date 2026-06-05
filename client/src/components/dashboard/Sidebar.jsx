import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Upload, 
  BookMarked, 
  BarChart3, 
  Settings, 
  MessageSquare,
  Users
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard />, path: '/dashboard' },
    { name: 'Upload Book', icon: <Upload />, path: '/dashboard/upload' },
    { name: 'My Books', icon: <BookMarked />, path: '/dashboard/books' },
    { name: 'Analytics', icon: <BarChart3 />, path: '/dashboard/analytics' },
    { name: 'Discussions', icon: <MessageSquare />, path: '/dashboard/discussions' },
    { name: 'Followers', icon: <Users />, path: '/dashboard/followers' },
    { name: 'Settings', icon: <Settings />, path: '/dashboard/settings' },
  ];

  return (
    <div className="w-64 glass-dark border-r border-white/10 h-[calc(100vh-6rem)] p-6 flex flex-col space-y-8">
      <div className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              location.pathname === item.path 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className="w-5 h-5">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </div>

      <div className="mt-auto">
         <div className="glass p-4 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
            <h4 className="text-white font-bold text-sm mb-1">Upgrade to Pro</h4>
            <p className="text-gray-500 text-xs mb-3">Get advanced analytics and premium publishing features.</p>
            <button className="w-full py-2 bg-white text-black rounded-lg text-xs font-bold hover:bg-gray-200 transition-all">
              Learn More
            </button>
         </div>
      </div>
    </div>
  );
};

export default Sidebar;
