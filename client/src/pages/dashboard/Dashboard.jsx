import { motion } from 'framer-motion';
import { BookMarked, Eye, Download, Star, TrendingUp, Users } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    { name: 'Total Reads', value: '12.4K', icon: <Eye />, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { name: 'Downloads', value: '856', icon: <Download />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { name: 'Avg Rating', value: '4.8', icon: <Star />, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { name: 'Followers', value: '2.1K', icon: <Users />, color: 'text-pink-500', bg: 'bg-pink-500/10' },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-bold text-white">Welcome back, {user?.name.split(' ')[0]}!</h1>
        <p className="text-gray-400">Here's what's happening with your books today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-3xl border border-white/10"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-gray-500 text-sm">{stat.name}</p>
            <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-white">Recent Uploads</h3>
            <button className="text-indigo-400 text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="glass p-4 rounded-2xl border border-white/10 flex items-center space-x-4">
                <div className="w-16 h-20 bg-white/5 rounded-xl flex-shrink-0" />
                <div className="flex-grow">
                  <h4 className="text-white font-bold">The Science of Everything</h4>
                  <p className="text-gray-500 text-xs">Uploaded 2 days ago • Technology</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">452 Reads</p>
                  <p className="text-green-500 text-xs flex items-center justify-end">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    +12%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white">Notifications</h3>
          <div className="glass p-6 rounded-3xl border border-white/10 space-y-6">
            {[1, 2, 3, 4].map((_, i) => (
              <div key={i} className="flex items-start space-x-3 text-sm pb-4 border-b border-white/5 last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">
                    <span className="text-white font-bold">Alex Johnson</span> commented on your book 
                    <span className="text-indigo-400"> "The Future of AI"</span>
                  </p>
                  <p className="text-gray-500 text-xs mt-1">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
