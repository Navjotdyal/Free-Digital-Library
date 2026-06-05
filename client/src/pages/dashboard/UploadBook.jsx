import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Image as ImageIcon, FileText, CheckCircle2, X } from 'lucide-react';
import api from '../../services/api';

const UploadBook = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    tags: '',
    isPremium: false,
    price: 0,
  });
  const [coverImage, setCoverImage]     = useState(null);   // File object
  const [coverPreview, setCoverPreview] = useState(null);   // Data URL for preview
  const [bookFile, setBookFile]         = useState(null);   // File object

  const [categories, setCategories] = useState([]);
  const [loading, setLoading]       = useState(false);
  const [success, setSuccess]       = useState(false);
  const [error, setError]           = useState('');

  const coverInputRef = useRef(null);
  const bookInputRef  = useRef(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/categories');
        setCategories(data.data);
      } catch {
        // silently fail — categories just won't populate
      }
    };
    fetchCategories();
  }, []);

  /* ── File handlers ──────────────────────────────────────────── */

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Cover image must be PNG, JPG, or WebP.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError('Cover image must be under 2 MB.');
      return;
    }

    setError('');
    setCoverImage(file);

    const reader = new FileReader();
    reader.onloadend = () => setCoverPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleBookFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ['application/pdf', 'application/epub+zip'];
    if (!allowed.includes(file.type)) {
      setError('Book file must be a PDF or ePub.');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setError('Book file must be under 50 MB.');
      return;
    }

    setError('');
    setBookFile(file);
  };

  /* ── Drag & drop ────────────────────────────────────────────── */

  const handleDrop = (field) => (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    // Reuse the same validation by faking an event
    const fakeEvent = { target: { files: [file] } };
    if (field === 'cover') handleCoverChange(fakeEvent);
    else handleBookFileChange(fakeEvent);
  };

  /* ── Submit ─────────────────────────────────────────────────── */

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!coverImage) { setError('Please upload a cover image.'); return; }
    if (!bookFile)   { setError('Please upload a PDF or ePub file.'); return; }

    setLoading(true);

    try {
      const payload = new FormData();
      payload.append('title',       formData.title);
      payload.append('description', formData.description);
      payload.append('category',    formData.category);
      payload.append('tags',        formData.tags);
      payload.append('isPremium',   formData.isPremium);
      payload.append('price',       formData.price);
      payload.append('coverImage',  coverImage);   // file field name must match backend
      payload.append('bookFile',    bookFile);

      await api.post('/books', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess(true);
      setFormData({ title: '', description: '', category: '', tags: '', isPremium: false, price: 0 });
      setCoverImage(null);
      setCoverPreview(null);
      setBookFile(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload book. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ── UI ─────────────────────────────────────────────────────── */

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">Publish New Book</h2>
        <p className="text-gray-400">Share your knowledge with the world</p>
      </div>

      {success && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-green-500/10 border border-green-500/20 text-green-400 p-6 rounded-3xl flex items-center space-x-4 mb-8"
        >
          <CheckCircle2 className="w-8 h-8 shrink-0" />
          <div>
            <h4 className="font-bold">Book Published Successfully!</h4>
            <p className="text-sm opacity-80">Your book is now live in the library.</p>
          </div>
          <button onClick={() => setSuccess(false)} className="ml-auto text-sm font-bold underline">
            Dismiss
          </button>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl flex items-center space-x-3 mb-6"
        >
          <X className="w-5 h-5 shrink-0" />
          <p className="text-sm">{error}</p>
          <button onClick={() => setError('')} className="ml-auto">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ── Left column – text fields ── */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Book Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. The Art of Digital Publishing"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">Description</label>
              <textarea
                required
                rows="5"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="What is your book about?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-all resize-none"
              />
            </div>

            {/* Category + Tags */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Category</label>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-all"
                >
                  <option value="" className="bg-slate-900">Select…</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat._id} className="bg-slate-900">
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Tags (comma-separated)</label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="tech, future, ai"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── Right column – uploads ── */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">

            {/* Cover image upload */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-400">Cover Image</label>

              {/* Hidden real file input */}
              <input
                ref={coverInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleCoverChange}
              />

              {coverPreview ? (
                /* Preview + remove */
                <div className="relative rounded-2xl overflow-hidden aspect-[3/4] max-h-52 w-full">
                  <img src={coverPreview} alt="Cover preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => { setCoverImage(null); setCoverPreview(null); coverInputRef.current.value = ''; }}
                    className="absolute top-2 right-2 bg-black/60 rounded-full p-1 hover:bg-red-500/80 transition-all"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              ) : (
                /* Drop zone */
                <div
                  onClick={() => coverInputRef.current.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop('cover')}
                  className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center space-y-3 hover:border-indigo-500/50 transition-all cursor-pointer bg-white/5 group"
                >
                  <div className="p-3 bg-white/5 rounded-full group-hover:bg-indigo-500/20 transition-all">
                    <ImageIcon className="w-6 h-6 text-gray-500 group-hover:text-indigo-400" />
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG or WebP · Max 2 MB</p>
                  <span className="text-xs text-indigo-400 font-bold">Browse Files or Drop here</span>
                </div>
              )}
            </div>

            {/* Book file upload */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-400">Book File (PDF / ePub)</label>

              {/* Hidden real file input */}
              <input
                ref={bookInputRef}
                type="file"
                accept="application/pdf,application/epub+zip,.epub"
                className="hidden"
                onChange={handleBookFileChange}
              />

              {bookFile ? (
                /* Selected file info */
                <div className="flex items-center space-x-3 bg-purple-500/10 border border-purple-500/20 rounded-2xl px-4 py-3">
                  <FileText className="w-5 h-5 text-purple-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm truncate">{bookFile.name}</p>
                    <p className="text-gray-500 text-xs">{(bookFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setBookFile(null); bookInputRef.current.value = ''; }}
                    className="text-gray-500 hover:text-red-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                /* Drop zone */
                <div
                  onClick={() => bookInputRef.current.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop('book')}
                  className="border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center space-y-3 hover:border-purple-500/50 transition-all cursor-pointer bg-white/5 group"
                >
                  <div className="p-3 bg-white/5 rounded-full group-hover:bg-purple-500/20 transition-all">
                    <FileText className="w-6 h-6 text-gray-500 group-hover:text-purple-400" />
                  </div>
                  <p className="text-xs text-gray-500">PDF or ePub · Max 50 MB</p>
                  <span className="text-xs text-purple-400 font-bold">Browse Files or Drop here</span>
                </div>
              )}
            </div>
          </div>

          {/* Monetize toggle */}
          <div className="glass p-6 rounded-3xl border border-white/10 flex items-center justify-between">
            <div>
              <h4 className="text-white font-bold text-sm">Monetize Content</h4>
              <p className="text-gray-500 text-xs">Set a price for your book</p>
            </div>
            <input
              type="checkbox"
              checked={formData.isPremium}
              onChange={(e) => setFormData({ ...formData, isPremium: e.target.checked })}
              className="w-10 h-10 accent-indigo-500 cursor-pointer"
            />
          </div>

          {formData.isPremium && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="glass p-6 rounded-3xl border border-white/10"
            >
              <label className="text-sm font-medium text-gray-400 block mb-2">Price (USD)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-all"
              />
            </motion.div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-4 flex items-center justify-center space-x-2 font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                <span>Uploading…</span>
              </span>
            ) : (
              <>
                <span>Publish Book</span>
                <Upload className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadBook;
