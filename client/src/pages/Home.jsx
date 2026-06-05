import { motion } from 'framer-motion';
import { BookOpen, Users, Sparkles, TrendingUp, ChevronRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6">
        {/* Background Elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full text-indigo-400 text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Next Generation Digital Library</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1]">
              Read, Write & <br />
              <span className="gradient-text">Publish Globally</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
              Explore a vast universe of knowledge. Upload books, publish articles, and connect with a global community of thinkers and creators.
            </p>
            
            <div className="flex flex-col sm:row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/explore" className="btn-primary flex items-center space-x-2 text-lg px-8 py-4">
                <span>Start Reading</span>
                <ChevronRight className="w-5 h-5" />
              </Link>
              <button className="flex items-center space-x-3 text-white font-medium hover:text-indigo-400 transition-colors group">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-indigo-500/20 transition-all">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <span>Watch Demo</span>
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-8">
              <div>
                <h4 className="text-3xl font-bold text-white">50K+</h4>
                <p className="text-gray-500 text-sm">Books</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <h4 className="text-3xl font-bold text-white">10M+</h4>
                <p className="text-gray-500 text-sm">Readers</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div>
                <h4 className="text-3xl font-bold text-white">2K+</h4>
                <p className="text-gray-500 text-sm">Writers</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 glass rounded-3xl p-4 rotate-3 hover:rotate-0 transition-transform duration-500">
               <img 
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800" 
                alt="Book Preview" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 glass-dark p-6 rounded-2xl border border-white/20 shadow-2xl animate-bounce">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                    <TrendingUp className="text-green-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Trending Now</p>
                    <p className="text-gray-400 text-xs">The Art of Innovation</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/5 rounded-full pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] border border-white/5 rounded-full pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-bold text-white">Why Choose OpenLibrary?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We've combined the classic reading experience with modern AI features to create the ultimate digital workspace.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { 
                icon: <BookOpen className="w-8 h-8 text-indigo-500" />, 
                title: 'Vast Library', 
                desc: 'Access thousands of PDFs and ePubs across various genres and categories.' 
              },
              { 
                icon: <Sparkles className="w-8 h-8 text-purple-500" />, 
                title: 'AI Summaries', 
                desc: 'Get instant insights with our AI-powered book summarization tool.' 
              },
              { 
                icon: <Users className="w-8 h-8 text-pink-500" />, 
                title: 'Community First', 
                desc: 'Engage in discussions, join reading clubs, and follow your favorite writers.' 
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="glass p-8 rounded-3xl card-hover border border-white/5"
              >
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto glass rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-600/10 to-purple-600/10 -z-10" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to share your story?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of writers who are already publishing their newsletters and books on OpenLibrary.
          </p>
          <Link to="/register" className="btn-secondary px-10 py-4 text-lg inline-block">
            Create Creator Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
