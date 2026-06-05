import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, ArrowRight, UserCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'reader'
  });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-6 py-12">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-lg"
      >
        <div className="glass p-8 md:p-12 rounded-[32px] border border-white/10 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
            <p className="text-gray-400">Join the OpenLibrary global community</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-4 py-3 rounded-xl text-sm mb-6 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <button 
                type="button"
                onClick={() => setFormData({...formData, role: 'reader'})}
                className={`p-4 rounded-2xl border transition-all flex flex-col items-center space-y-2 ${
                  formData.role === 'reader' 
                    ? 'bg-indigo-500/20 border-indigo-500/50 ring-2 ring-indigo-500/20' 
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.role === 'reader' ? 'bg-indigo-500' : 'bg-white/10'}`}>
                   <User className="text-white w-5 h-5" />
                </div>
                <span className="text-white font-bold">Reader</span>
                <span className="text-xs text-gray-500">Discover and read</span>
              </button>

              <button 
                type="button"
                onClick={() => setFormData({...formData, role: 'writer'})}
                className={`p-4 rounded-2xl border transition-all flex flex-col items-center space-y-2 ${
                  formData.role === 'writer' 
                    ? 'bg-purple-500/20 border-purple-500/50 ring-2 ring-purple-500/20' 
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.role === 'writer' ? 'bg-purple-500' : 'bg-white/10'}`}>
                   <UserCircle className="text-white w-5 h-5" />
                </div>
                <span className="text-white font-bold">Writer</span>
                <span className="text-xs text-gray-500">Publish and grow</span>
              </button>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
                  placeholder="••••••••"
                  required
                  minLength="6"
                />
              </div>
            </div>

            <div className="flex items-start space-x-3 ml-1">
              <input type="checkbox" className="mt-1 accent-indigo-500" required />
              <p className="text-xs text-gray-500 leading-relaxed">
                By creating an account, you agree to our <a href="#" className="text-indigo-400">Terms of Service</a> and <a href="#" className="text-indigo-400">Privacy Policy</a>.
              </p>
            </div>

            <button type="submit" className="btn-primary w-full py-4 flex items-center justify-center space-x-2 font-bold text-lg">
              <span>Create Account</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="mt-10 text-center text-gray-400 text-sm">
            Already have an account? <Link to="/login" className="text-indigo-400 font-bold hover:text-indigo-300">Log in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
