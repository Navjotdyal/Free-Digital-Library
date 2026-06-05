import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Book, MessageCircle, Heart } from 'lucide-react';
import { io } from 'socket.io-client';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([]);
  const [show, setShow] = useState(false);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000');
    setSocket(newSocket);

    newSocket.on('notification', (notification) => {
      setNotifications(prev => [notification, ...prev]);
    });

    return () => newSocket.close();
  }, []);

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setShow(!show)}
        className="p-2 text-gray-400 hover:text-white transition-colors relative"
      >
        <Bell className="w-5 h-5" />
        {notifications.length > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        )}
      </button>

      <AnimatePresence>
        {show && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-4 w-80 glass-dark border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-[100]"
          >
            <div className="p-4 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-white font-bold">Notifications</h3>
              <button onClick={() => setNotifications([])} className="text-xs text-gray-500 hover:text-indigo-400 font-medium">Clear All</button>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {notifications.length > 0 ? (
                notifications.map((n, i) => (
                  <div key={i} className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors flex space-x-3">
                    <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      {n.type === 'like' ? <Heart className="w-5 h-5 text-pink-500" /> : <MessageCircle className="w-5 h-5 text-indigo-400" />}
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm text-gray-300">
                        <span className="text-white font-bold">{n.user}</span> {n.message}
                      </p>
                      <p className="text-[10px] text-gray-500 mt-1">Just now</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center space-y-2">
                  <Bell className="w-8 h-8 text-gray-700 mx-auto" />
                  <p className="text-gray-500 text-sm">No new notifications</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationCenter;
