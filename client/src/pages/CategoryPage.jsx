import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import BookCard from '../components/books/BookCard';
import { ArrowLeft, BookOpen } from 'lucide-react';

const CategoryPage = () => {
  const { slug } = useParams();
  const [books, setBooks] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/books?categorySlug=${slug}`);
        setBooks(data.data);
        // Find category info from the first book or another API call
        if (data.data.length > 0) {
            setCategory(data.data[0].category);
        }
      } catch (error) {
        console.error('Error fetching category books:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategoryData();
  }, [slug]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
       <Link to="/explore" className="inline-flex items-center space-x-2 text-gray-400 hover:text-indigo-400 mb-8 transition-colors">
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Library</span>
      </Link>

      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-white mb-2">{category?.name || 'Category'}</h1>
        <p className="text-gray-400">Showing all books in this category</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
           {[...Array(8)].map((_, i) => (
             <div key={i} className="aspect-[3/4] bg-white/5 rounded-3xl animate-pulse" />
           ))}
        </div>
      ) : books.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {books.map(book => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
           <BookOpen className="w-12 h-12 text-gray-600 mx-auto mb-4" />
           <p className="text-gray-500">No books found in this category yet.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
