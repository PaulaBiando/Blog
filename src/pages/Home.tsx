import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { Search, ChevronRight, User, Calendar, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

interface Post {
  id: number;
  title: string;
  author: string;
  content: string;
  category: string;
  created_at: string;
  image_url?: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();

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
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-[#1a1a1a]/10 pb-12">
        <div className="max-w-3xl">
          <h1 className="text-6xl md:text-8xl font-serif font-light text-[#1a1a1a] tracking-tight leading-none mb-6">
            The <span className="italic text-[#5A5A40]">Journal</span>
          </h1>
          <p className="text-xl text-[#1a1a1a]/70 font-light">
            Discover insights, tutorials, and stories from our community of writers.
          </p>
        </div>
        
        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-[#1a1a1a]/40" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-3 border border-[#1a1a1a]/20 rounded-full bg-transparent placeholder-[#1a1a1a]/40 focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] text-sm transition-all"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#5A5A40]"></div>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-32 bg-white rounded-[32px] border border-[#1a1a1a]/5 shadow-sm">
          <h3 className="mt-2 text-lg font-serif font-medium text-[#1a1a1a]">No posts found</h3>
          <p className="mt-2 text-sm text-[#1a1a1a]/60 font-light">
            {searchQuery ? "We couldn't find anything matching your search." : "Get started by creating a new post."}
          </p>
          {!searchQuery && isAdmin && (
            <div className="mt-8">
              <Link
                to="/admin"
                className="inline-flex items-center rounded-full bg-[#5A5A40] px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#4A4A30] transition-colors uppercase tracking-widest"
              >
                Go to Admin
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <motion.article
              key={post.id}
              whileHover={{ y: -4 }}
              className="flex flex-col items-start justify-between bg-white rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#1a1a1a]/5 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-500 overflow-hidden"
            >
              {post.image_url && (
                <div className="w-full h-48 sm:h-56 overflow-hidden bg-[#f5f5f0]">
                  <img 
                    src={post.image_url} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
              <div className="flex-1 flex flex-col w-full p-8">
                <div className="flex items-center gap-x-3 text-xs mb-6">
                  <span className="inline-flex items-center rounded-full bg-[#5A5A40] px-3 py-1 font-medium text-white tracking-wide uppercase text-[10px]">
                    {post.category}
                  </span>
                  <time dateTime={post.created_at} className="text-[#1a1a1a]/50 font-medium">
                    {format(new Date(post.created_at), 'MMM d, yyyy')}
                  </time>
                </div>
                
                <div className="group relative flex-1">
                  <h3 className="text-2xl font-serif font-medium leading-tight text-[#1a1a1a] group-hover:text-[#5A5A40] transition-colors line-clamp-3 mb-4">
                    <Link to={`/post/${post.id}`}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1a1a1a]/70 line-clamp-3 font-light">
                    {post.content}
                  </p>
                </div>
                
                <div className="relative mt-8 flex items-center justify-between pt-6 border-t border-[#1a1a1a]/5 w-full">
                  <div className="flex items-center gap-x-3">
                    <div className="h-8 w-8 rounded-full bg-[#f5f5f0] flex items-center justify-center text-[#5A5A40] font-serif italic text-lg border border-[#1a1a1a]/10">
                      {post.author.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-sm">
                      <p className="font-medium text-[#1a1a1a]">
                        {post.author}
                      </p>
                    </div>
                  </div>
                  <div className="text-[#5A5A40] flex items-center text-xs font-medium uppercase tracking-widest group-hover:underline underline-offset-4">
                    Read <ChevronRight className="w-3 h-3 ml-1" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </motion.div>
  );
}
