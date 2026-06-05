import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, BookOpen, Grid, List as ListIcon } from 'lucide-react';
import api from '../services/api';
import BookCard from '../components/books/BookCard';

const Explore = () => {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('-createdAt');
  const [viewType, setViewType] = useState('grid');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [booksRes, catsRes] = await Promise.all([
          api.get(`/books?search=${search}${selectedCategory !== 'all' ? `&category=${selectedCategory}` : ''}&sort=${sortBy}`),
          api.get('/categories')
        ]);
        setBooks(booksRes.data.data);
        setCategories(catsRes.data.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchData, 500);
    return () => clearTimeout(timeoutId);
  }, [search, selectedCategory, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header & Search */}
      <div className="flex flex-col md:row justify-between items-start md:items-center gap-6 mb-12">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-white">Explore Library</h1>
          <p className="text-gray-400">Discover over 50,000+ digital books and resources</p>
        </div>

        <div className="w-full md:w-auto flex items-center space-x-4">
          <div className="relative flex-grow md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by title, author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-all"
            />
          </div>
          <button className="p-3 bg-white/5 border border-white/10 rounded-2xl text-gray-400 hover:text-white transition-all">
            <SlidersHorizontal className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Filters & Controls */}
      <div className="flex flex-col md:row justify-between items-start md:items-center gap-6 mb-12 py-6 border-y border-white/5">
        <div className="flex items-center space-x-4 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
          <button 
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              selectedCategory === 'all' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            All Books
          </button>
          {categories.map(cat => (
            <button 
              key={cat._id}
              onClick={() => setSelectedCategory(cat._id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                selectedCategory === cat._id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-6 w-full md:w-auto justify-between md:justify-start">
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent text-gray-400 text-sm focus:outline-none cursor-pointer hover:text-white"
          >
            <option value="-createdAt" className="bg-slate-900">Latest Releases</option>
            <option value="-viewCount" className="bg-slate-900">Most Popular</option>
            <option value="-averageRating" className="bg-slate-900">Top Rated</option>
            <option value="title" className="bg-slate-900">A - Z</option>
          </select>

          <div className="flex items-center bg-white/5 rounded-xl p-1">
            <button 
              onClick={() => setViewType('grid')}
              className={`p-2 rounded-lg transition-all ${viewType === 'grid' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewType('list')}
              className={`p-2 rounded-lg transition-all ${viewType === 'list' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <ListIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Book Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="space-y-4 animate-pulse">
              <div className="aspect-[3/4] bg-white/5 rounded-3xl" />
              <div className="h-4 bg-white/5 rounded w-3/4" />
              <div className="h-4 bg-white/5 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : books.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8"
        >
          <AnimatePresence>
            {books.map(book => (
              <BookCard key={book._id} book={book} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="py-20 text-center space-y-6">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto">
            <BookOpen className="w-10 h-10 text-gray-600" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">No books found</h3>
            <p className="text-gray-500">Try adjusting your filters or search terms</p>
          </div>
          <button 
            onClick={() => {setSearch(''); setSelectedCategory('all');}}
            className="text-indigo-400 font-bold hover:text-indigo-300 underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Explore;
