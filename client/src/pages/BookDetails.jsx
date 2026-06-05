import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Star, Download, Share2, Bookmark, MessageSquare, Clock, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import Reader from '../components/books/Reader';

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showReader, setShowReader] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await api.get(`/books/${id}`);
        setBook(data.data);
      } catch (error) {
        console.error('Error fetching book:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;
  if (!book) return <div className="min-h-screen flex items-center justify-center text-white">Book not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link to="/explore" className="inline-flex items-center space-x-2 text-gray-400 hover:text-indigo-400 transition-colors mb-12 group">
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Library</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left: Book Cover & Actions */}
        <div className="lg:col-span-4 space-y-8">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass rounded-[40px] p-4 border border-white/10 shadow-2xl overflow-hidden"
          >
            <img src={book.coverImage} alt={book.title} className="w-full rounded-[32px] shadow-2xl" />
          </motion.div>

          <div className="flex flex-col space-y-4">
            <button 
              onClick={() => setShowReader(true)}
              className="btn-primary w-full py-4 flex items-center justify-center space-x-3 text-lg font-bold"
            >
              <BookOpen className="w-6 h-6" />
              <span>Read Online</span>
            </button>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all">
                <Download className="w-5 h-5" />
                <span>Download</span>
              </button>
              <button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white py-4 rounded-2xl flex items-center justify-center space-x-2 transition-all">
                <Bookmark className="w-5 h-5" />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Book Info */}
        <div className="lg:col-span-8 space-y-12">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="bg-indigo-500/20 text-indigo-400 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-indigo-500/20">
                {book.category?.name}
              </span>
              <div className="flex items-center space-x-1 text-yellow-500 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-bold">{book.averageRating}</span>
                <span className="text-xs text-gray-500 ml-1">({book.numReviews} reviews)</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
              {book.title}
            </h1>

            <div className="flex items-center space-x-4 pt-4 border-t border-white/5">
              <img src={book.author?.profilePicture} className="w-12 h-12 rounded-full border border-white/10" />
              <div>
                <p className="text-gray-500 text-sm">Written by</p>
                <p className="text-white font-bold text-lg">{book.author?.name}</p>
              </div>
              <button className="ml-8 text-indigo-400 font-bold hover:text-indigo-300 transition-colors">Follow</button>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white">About this book</h3>
            <p className="text-gray-400 text-lg leading-relaxed whitespace-pre-line">
              {book.description}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-white/5">
             <div className="space-y-1 text-center md:text-left">
                <p className="text-gray-500 text-xs uppercase tracking-widest">Pages</p>
                <p className="text-white font-bold">342</p>
             </div>
             <div className="space-y-1 text-center md:text-left">
                <p className="text-gray-500 text-xs uppercase tracking-widest">Language</p>
                <p className="text-white font-bold">English</p>
             </div>
             <div className="space-y-1 text-center md:text-left">
                <p className="text-gray-500 text-xs uppercase tracking-widest">Published</p>
                <p className="text-white font-bold">{new Date(book.createdAt).toLocaleDateString()}</p>
             </div>
             <div className="space-y-1 text-center md:text-left">
                <p className="text-gray-500 text-xs uppercase tracking-widest">Format</p>
                <p className="text-white font-bold uppercase">{book.fileType}</p>
             </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-3">
             {book.tags?.map(tag => (
               <span key={tag} className="bg-white/5 border border-white/10 text-gray-400 px-4 py-2 rounded-xl text-sm hover:border-white/20 transition-all cursor-pointer">
                 #{tag}
               </span>
             ))}
          </div>

          {/* Community Stats */}
          <div className="flex items-center space-x-12 pt-4">
             <div className="flex items-center space-x-3 group cursor-pointer">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-indigo-500/20 transition-all">
                  <MessageSquare className="w-6 h-6 text-gray-400 group-hover:text-indigo-400" />
                </div>
                <span className="text-gray-400 group-hover:text-indigo-400 font-medium">124 Discussions</span>
             </div>
             <div className="flex items-center space-x-3 group cursor-pointer">
                <div className="p-3 bg-white/5 rounded-full group-hover:bg-purple-500/20 transition-all">
                  <Share2 className="w-6 h-6 text-gray-400 group-hover:text-purple-400" />
                </div>
                <span className="text-gray-400 group-hover:text-purple-400 font-medium">856 Shares</span>
             </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showReader && (
          <Reader 
            fileUrl={book.fileUrl} 
            fileType={book.fileType} 
            title={book.title} 
            onClose={() => setShowReader(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookDetails;
