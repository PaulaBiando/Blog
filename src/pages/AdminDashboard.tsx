import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import { Edit, Trash2, Plus, Search, Calendar, Tag } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  author: string;
  category: string;
  created_at: string;
  image_url?: string;
}

export default function AdminDashboard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, [searchQuery]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const url = searchQuery ? `/api/posts?search=${encodeURIComponent(searchQuery)}` : '/api/posts';
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch posts');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete post');
      
      // Refresh posts list
      fetchPosts();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20"
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 border-b border-[#1a1a1a]/10 pb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif font-light text-[#1a1a1a] tracking-tight">
            Admin <span className="italic text-[#5A5A40]">Dashboard</span>
          </h1>
          <p className="mt-4 text-[#1a1a1a]/60 font-light">
            Manage your journal entries.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-[#1a1a1a]/40" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-2.5 border border-[#1a1a1a]/20 rounded-full bg-transparent placeholder-[#1a1a1a]/40 focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] text-sm transition-all"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
          <Link
            to="/admin/create"
            className="inline-flex items-center justify-center rounded-full bg-[#5A5A40] px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-[#4A4A30] transition-colors uppercase tracking-widest"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#1a1a1a]/5 overflow-hidden">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#5A5A40]"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-24">
            <h3 className="mt-2 text-lg font-serif font-medium text-[#1a1a1a]">No posts found</h3>
            <p className="mt-2 text-sm text-[#1a1a1a]/60 font-light">
              {searchQuery ? "We couldn't find anything matching your search." : "Get started by creating a new post."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#1a1a1a]/5">
              <thead className="bg-[#f5f5f0]/50">
                <tr>
                  <th scope="col" className="px-8 py-4 text-left text-xs font-medium text-[#1a1a1a]/50 uppercase tracking-widest">
                    Title & Author
                  </th>
                  <th scope="col" className="px-8 py-4 text-left text-xs font-medium text-[#1a1a1a]/50 uppercase tracking-widest">
                    Category
                  </th>
                  <th scope="col" className="px-8 py-4 text-left text-xs font-medium text-[#1a1a1a]/50 uppercase tracking-widest">
                    Date
                  </th>
                  <th scope="col" className="relative px-8 py-4">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#1a1a1a]/5">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-[#f5f5f0]/30 transition-colors">
                    <td className="px-8 py-5 whitespace-nowrap">
                      <div className="flex items-center">
                        <div>
                          <div className="text-base font-serif font-medium text-[#1a1a1a]">
                            <Link to={`/post/${post.id}`} className="hover:text-[#5A5A40] transition-colors">
                              {post.title}
                            </Link>
                          </div>
                          <div className="text-sm text-[#1a1a1a]/50 font-light mt-0.5">{post.author}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-full bg-[#5A5A40]/10 px-3 py-1 text-[10px] font-medium text-[#5A5A40] uppercase tracking-widest">
                        {post.category}
                      </span>
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-sm text-[#1a1a1a]/60 font-light">
                      {format(new Date(post.created_at), 'MMM d, yyyy')}
                    </td>
                    <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-4">
                        <Link
                          to={`/admin/edit/${post.id}`}
                          className="text-[#1a1a1a]/50 hover:text-[#5A5A40] transition-colors flex items-center uppercase tracking-widest text-[10px]"
                        >
                          <Edit className="w-3.5 h-3.5 mr-1.5" />
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="text-red-400 hover:text-red-600 transition-colors flex items-center uppercase tracking-widest text-[10px]"
                        >
                          <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}
