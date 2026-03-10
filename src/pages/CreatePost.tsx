import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Send, ArrowLeft, Image as ImageIcon } from 'lucide-react';

export default function CreatePost() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    content: '',
    image_url: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create post');
      }

      const newPost = await response.json();
      navigate(`/post/${newPost.id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20"
    >
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-xs font-medium text-[#1a1a1a]/50 hover:text-[#1a1a1a] mb-12 transition-colors uppercase tracking-widest"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </button>

      <div className="bg-white rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#1a1a1a]/5 overflow-hidden">
        <div className="px-6 py-10 sm:px-16 sm:py-16 border-b border-[#1a1a1a]/5 bg-[#f5f5f0]/30">
          <h1 className="text-4xl md:text-5xl font-serif font-light text-[#1a1a1a] tracking-tight">Create a New Post</h1>
          <p className="mt-4 text-[#1a1a1a]/60 font-light">
            Share your thoughts, tutorials, or stories with the world.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-10 sm:px-16 sm:py-16 space-y-8">
          {error && (
            <div className="rounded-xl bg-red-50 p-4 border border-red-100">
              <div className="flex">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Error</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-y-8 gap-x-6 sm:grid-cols-6">
            <div className="sm:col-span-6">
              <label htmlFor="title" className="block text-sm font-medium leading-6 text-[#1a1a1a]">
                Title
              </label>
              <div className="mt-2">
                <input
                  type="text"
                  name="title"
                  id="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-[#1a1a1a]/10 py-3 px-4 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] sm:text-sm bg-[#f5f5f0]/50 transition-all"
                  placeholder="e.g., The Future of Web Development"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="author" className="block text-sm font-medium leading-6 text-[#1a1a1a]">
                Author Name
              </label>
              <div className="mt-2">
                <input
                  type="text"
                  name="author"
                  id="author"
                  required
                  value={formData.author}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-[#1a1a1a]/10 py-3 px-4 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] sm:text-sm bg-[#f5f5f0]/50 transition-all"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="category" className="block text-sm font-medium leading-6 text-[#1a1a1a]">
                Category
              </label>
              <div className="mt-2">
                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-[#1a1a1a]/10 py-3 px-4 text-[#1a1a1a] focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] sm:text-sm bg-[#f5f5f0]/50 transition-all"
                >
                  <option value="" disabled>Select a category</option>
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="Development">Development</option>
                  <option value="Tutorial">Tutorial</option>
                  <option value="News">News</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-6">
              <label htmlFor="image_url" className="block text-sm font-medium leading-6 text-[#1a1a1a]">
                Cover Image URL (Optional)
              </label>
              <div className="mt-2 relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <ImageIcon className="h-4 w-4 text-[#1a1a1a]/40" />
                </div>
                <input
                  type="url"
                  name="image_url"
                  id="image_url"
                  value={formData.image_url}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-[#1a1a1a]/10 py-3 pl-11 pr-4 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] sm:text-sm bg-[#f5f5f0]/50 transition-all"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>

            <div className="col-span-full">
              <label htmlFor="content" className="block text-sm font-medium leading-6 text-[#1a1a1a]">
                Content
              </label>
              <div className="mt-2">
                <textarea
                  id="content"
                  name="content"
                  rows={12}
                  required
                  value={formData.content}
                  onChange={handleChange}
                  className="block w-full rounded-xl border border-[#1a1a1a]/10 py-3 px-4 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] sm:text-sm bg-[#f5f5f0]/50 transition-all resize-y"
                  placeholder="Write your amazing content here... You can use Markdown to format text and embed images like ![alt text](image_url)"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-x-6 border-t border-[#1a1a1a]/5 pt-8 mt-8">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="text-sm font-medium leading-6 text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors uppercase tracking-widest"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center rounded-full bg-[#5A5A40] px-8 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#4A4A30] disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-widest"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Publish Post
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
