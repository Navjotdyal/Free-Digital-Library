import { motion } from 'framer-motion';
import { Star, Download, Eye, Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="glass rounded-3xl overflow-hidden border border-white/5 group"
    >
      <Link to={`/books/${book._id}`} className="block relative aspect-[3/4] overflow-hidden">
        <img 
          src={book.coverImage} 
          alt={book.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <button className="btn-primary w-full py-2 flex items-center justify-center space-x-2 text-sm">
            <span>Read Now</span>
          </button>
        </div>
        <button className="absolute top-4 right-4 p-2 glass-dark rounded-full hover:bg-indigo-500 transition-colors">
          <Bookmark className="w-4 h-4 text-white" />
        </button>
        {book.isPremium && (
          <div className="absolute top-4 left-4 bg-yellow-500 text-black text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            Premium
          </div>
        )}
      </Link>

      <div className="p-5 space-y-3">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <Link to={`/category/${book.category?.slug}`} className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest hover:text-indigo-300 transition-colors">
              {book.category?.name || 'Uncategorized'}
            </Link>
            <h3 className="text-white font-bold line-clamp-1 group-hover:text-indigo-400 transition-colors">
              {book.title}
            </h3>
          </div>
          <div className="flex items-center space-x-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-xs font-bold">{book.averageRating || '0.0'}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
            <img src={book.author?.profilePicture} className="w-6 h-6 rounded-full border border-white/10" />
            <span className="text-xs text-gray-400">By <span className="text-gray-300 font-medium">{book.author?.name}</span></span>
        </div>

        <div className="pt-4 border-t border-white/5 flex justify-between items-center text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span className="text-xs">{book.viewCount || 0}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Download className="w-4 h-4" />
              <span className="text-xs">{book.downloadCount || 0}</span>
            </div>
          </div>
          <span className="text-xs font-bold text-gray-400">
            {book.fileType?.toUpperCase()}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default BookCard;
