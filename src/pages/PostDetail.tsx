import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Tag, User, MessageSquare } from 'lucide-react';
import Markdown from 'react-markdown';

interface Post {
  id: number;
  title: string;
  author: string;
  content: string;
  category: string;
  created_at: string;
  updated_at: string;
  image_url?: string;
}

interface Comment {
  id: number;
  author: string;
  content: string;
  created_at: string;
}

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Comment form state
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentContent, setCommentContent] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    fetchPostAndComments();
  }, [id]);

  const fetchPostAndComments = async () => {
    try {
      setLoading(true);
      const [postRes, commentsRes] = await Promise.all([
        fetch(`/api/posts/${id}`),
        fetch(`/api/posts/${id}/comments`)
      ]);

      if (!postRes.ok) throw new Error('Post not found');
      
      const postData = await postRes.json();
      const commentsData = await commentsRes.json();
      
      setPost(postData);
      setComments(commentsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentContent.trim()) return;

    setSubmittingComment(true);
    try {
      const response = await fetch(`/api/posts/${id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          author: commentAuthor,
          content: commentContent,
        }),
      });

      if (!response.ok) throw new Error('Failed to add comment');
      
      // Refresh comments
      const commentsRes = await fetch(`/api/posts/${id}/comments`);
      const commentsData = await commentsRes.json();
      setComments(commentsData);
      
      // Reset form
      setCommentAuthor('');
      setCommentContent('');
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#5A5A40]"></div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-serif font-medium text-[#1a1a1a] mb-4">Post not found</h2>
        <p className="text-[#1a1a1a]/60 mb-8 font-light">{error}</p>
        <Link to="/" className="text-[#5A5A40] hover:text-[#4A4A30] font-medium uppercase tracking-widest text-sm">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20"
    >
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-xs font-medium text-[#1a1a1a]/50 hover:text-[#1a1a1a] mb-12 transition-colors uppercase tracking-widest"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Journal
      </button>

      <article className="bg-white rounded-[32px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#1a1a1a]/5 overflow-hidden mb-12">
        {post.image_url && (
          <div className="w-full h-64 sm:h-96 overflow-hidden bg-[#f5f5f0]">
            <img 
              src={post.image_url} 
              alt={post.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
        <div className="px-6 py-10 sm:px-16 sm:py-20 border-b border-[#1a1a1a]/5">
          <div className="flex flex-wrap items-center gap-4 text-xs mb-8">
            <span className="inline-flex items-center rounded-full bg-[#5A5A40] px-4 py-1.5 font-medium text-white uppercase tracking-widest">
              {post.category}
            </span>
            <time dateTime={post.created_at} className="text-[#1a1a1a]/50 font-medium uppercase tracking-widest">
              {format(new Date(post.created_at), 'MMMM d, yyyy')}
            </time>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-serif font-light text-[#1a1a1a] tracking-tight mb-12 leading-[1.1]">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-x-4">
              <div className="h-12 w-12 rounded-full bg-[#f5f5f0] flex items-center justify-center text-[#5A5A40] font-serif italic text-xl border border-[#1a1a1a]/10">
                {post.author.charAt(0).toUpperCase()}
              </div>
              <div className="text-sm leading-6">
                <p className="font-medium text-[#1a1a1a] text-base">{post.author}</p>
                <p className="text-[#1a1a1a]/50 uppercase tracking-widest text-[10px]">Author</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="px-6 py-12 sm:px-16 sm:py-20 max-w-none text-[#1a1a1a]/80 leading-relaxed text-lg sm:text-xl font-light">
          <div className="prose prose-stone prose-lg max-w-none prose-headings:font-serif prose-headings:font-medium prose-headings:text-[#1a1a1a] prose-p:text-[#1a1a1a]/80 prose-a:text-[#5A5A40] prose-a:no-underline hover:prose-a:underline prose-img:rounded-2xl">
            <Markdown>{post.content}</Markdown>
          </div>
        </div>
      </article>

      {/* Comments Section */}
      <div className="bg-white rounded-[32px] p-6 sm:p-16 border border-[#1a1a1a]/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex items-center gap-3 mb-12 border-b border-[#1a1a1a]/5 pb-6">
          <h2 className="text-3xl font-serif font-light text-[#1a1a1a]">Responses ({comments.length})</h2>
        </div>

        {/* Comment Form */}
        <form onSubmit={handleCommentSubmit} className="mb-16">
          <div className="space-y-6">
            <div>
              <label htmlFor="commentAuthor" className="sr-only">Name</label>
              <input
                type="text"
                id="commentAuthor"
                required
                placeholder="Your name"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                className="block w-full rounded-xl border border-[#1a1a1a]/10 py-3 px-4 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] sm:text-sm bg-[#f5f5f0]/50 transition-all"
              />
            </div>
            <div>
              <label htmlFor="commentContent" className="sr-only">Comment</label>
              <textarea
                id="commentContent"
                required
                rows={4}
                placeholder="What are your thoughts?"
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                className="block w-full rounded-xl border border-[#1a1a1a]/10 py-3 px-4 text-[#1a1a1a] placeholder:text-[#1a1a1a]/30 focus:outline-none focus:ring-1 focus:ring-[#5A5A40] focus:border-[#5A5A40] sm:text-sm resize-y bg-[#f5f5f0]/50 transition-all"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submittingComment}
                className="inline-flex items-center rounded-full bg-[#5A5A40] px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#4A4A30] disabled:opacity-50 transition-colors uppercase tracking-widest"
              >
                {submittingComment ? 'Posting...' : 'Post Response'}
              </button>
            </div>
          </div>
        </form>

        {/* Comments List */}
        <div className="space-y-8">
          {comments.length === 0 ? (
            <p className="text-center text-[#1a1a1a]/50 py-8 font-light italic">No responses yet. Be the first to share your thoughts.</p>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="flex gap-4 group">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 rounded-full bg-[#f5f5f0] flex items-center justify-center text-[#5A5A40] font-serif italic text-lg border border-[#1a1a1a]/10">
                    {comment.author.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div className="flex-1 border-b border-[#1a1a1a]/5 pb-8 group-last:border-0 group-last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-base font-medium text-[#1a1a1a]">{comment.author}</h4>
                    <time className="text-xs text-[#1a1a1a]/40 uppercase tracking-widest">
                      {format(new Date(comment.created_at), 'MMM d, yyyy')}
                    </time>
                  </div>
                  <p className="text-base text-[#1a1a1a]/70 whitespace-pre-wrap font-light leading-relaxed">{comment.content}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
}
