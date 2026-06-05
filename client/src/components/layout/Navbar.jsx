import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Book, Search, User, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NotificationCenter from './NotificationCenter';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Explore', path: '/explore' },
        { name: 'Community', path: '/community' },
        { name: 'Publish', path: '/publish' },
        { name: 'About', path: '/about' },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 glass-dark border-b border-white/10 px-6 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <Book className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold gradient-text">OpenLibrary</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-gray-300 hover:text-white transition-colors duration-200 font-medium"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center space-x-4">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                    <NotificationCenter />
                    {user ? (
                        <div className="flex items-center space-x-4">
                            <Link to="/dashboard" className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:bg-white/10 transition-all">
                                <div className="w-8 h-8 rounded-full overflow-hidden">
                                    <img src={user.profilePicture} alt={user.name} className="w-full h-full object-cover" />
                                </div>
                                <span className="text-sm font-medium text-white">{user.name}</span>
                            </Link>
                            <button onClick={logout} className="p-2 text-gray-400 hover:text-red-400 transition-colors">
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center space-x-4">
                            <Link to="/login" className="text-white font-medium hover:text-indigo-400 transition-colors">Login</Link>
                            <Link to="/register" className="btn-primary">Get Started</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden mt-4 space-y-4 pb-4"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className="block text-gray-300 hover:text-white"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-4 border-t border-white/10 flex flex-col space-y-4">
                            {!user && (
                                <>
                                    <Link to="/login" className="text-white" onClick={() => setIsOpen(false)}>Login</Link>
                                    <Link to="/register" className="btn-primary text-center" onClick={() => setIsOpen(false)}>Get Started</Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
