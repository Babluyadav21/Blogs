import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, MessageSquare, Heart } from 'lucide-react';
// import { BLOG_POSTS } from '../data/mockData';

export default function BlogDetails({ postId, posts, onBack, onPostSelect }) {




    if (!posts || posts.length === 0) {
    return <div>Loading...</div>;
  }

  const post = posts.find(p => p.id === postId);

  if (!post) {
    return <div>Post not found</div>;
  }

  const relatedPosts = posts
    .filter(p => p.id !== post.id)
    .slice(0, 2);

  const [likes, setLikes] = useState(42);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState([
    { id: 1, user: "Sarah K.", text: "This article articulated exactly what I needed to hear today.", date: "2 hours ago" }
  ]);
  const [newComment, setNewComment] = useState("");

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      setComments([...comments, {
        id: Date.now(),
        user: "Anonymous Reader",
        text: newComment,
        date: "Just now"
      }]);
      setNewComment("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto py-4"
    >
      {/* Navigation Return Hook */}
      <button onClick={onBack} className="inline-flex items-center text-xs md:text-sm font-medium text-slate-500 hover:text-green-500 mb-8 transition-colors group">
        <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Articles
      </button>

      {/* Metadata Layout Grid */}
      <div className="mb-8">
        <span className="text-xs font-bold text-green-500 dark:text-green-400 uppercase tracking-widest">{post.category}</span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2 mb-6 text-slate-900 dark:text-white leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center space-x-4 border-b border-slate-100 dark:border-slate-900 pb-6">
          <img src={post.author.avatar} alt={post.author.name} className="h-11 w-11 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{post.author.name}</p>
            <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
              <span>{post.date}</span>
              <span>•</span>
              <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1" />{post.readingTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Full-Width Header Photo */}
      <div className="aspect-[21/9] w-full rounded-2xl overflow-hidden mb-10 bg-slate-100 dark:bg-slate-900">
        <img src={post.image} alt="" className="w-full h-full object-cover" />
      </div>

      {post.author.bio && (
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900">
          <div className="flex items-center gap-4">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-16 h-16 rounded-full"
            />

            <div>
              <h3 className="font-bold text-lg">
                {post.author.name}
              </h3>

              <p className="text-slate-500">
                {post.author.bio}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Content Canvas */}
      <div className="prose prose-slate dark:prose-invert max-w-none mb-12">
        <p className="text-base md:text-lg font-medium text-slate-600 dark:text-slate-300 leading-relaxed mb-6 italic">
          {post.excerpt}
        </p>
        <div className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line text-sm md:text-base space-y-4">
          {post.content}
        </div>
      </div>

      {/* Interaction Bar */}
      <div className="flex items-center space-x-6 border-y border-slate-100 dark:border-slate-900 py-4 mb-12">
        <button
          onClick={() => { setLiked(!liked); setLikes(liked ? likes - 1 : likes + 1); }}
          className={`flex items-center space-x-2 text-xs md:text-sm font-medium transition-colors ${liked ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500'}`}
        >
          <Heart className={`h-5 w-5 ${liked ? 'fill-current' : ''}`} /> <span>{likes} Likes</span>
        </button>
        <span className="flex items-center space-x-2 text-xs md:text-sm text-slate-400">
          <MessageSquare className="h-5 w-5" /> <span>{comments.length} Comments</span>
        </span>
      </div>

      {/* Related Posts Section */}
      <div className="mb-16">
        <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white mb-6">Read Next</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedPosts.map(p => (
            <div
              key={p.id}
              onClick={() => { onPostSelect(p.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="p-4 rounded-xl border border-slate-100 dark:border-slate-900 hover:border-green-200 dark:hover:border-slate-800 transition-all cursor-pointer group"
            >
              <img src={p.image} alt="" className="aspect-[16/9] w-full object-cover rounded-lg mb-3" />
              <h5 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-green-500 transition-colors line-clamp-1">{p.title}</h5>
            </div>
          ))}
        </div>
      </div>

      {/* Discussion Subsystem */}
      <div className="border-t border-slate-100 dark:border-slate-900 pt-8 pb-12">
        <h4 className="font-serif text-lg font-bold text-slate-900 dark:text-white mb-6">Discussion</h4>

        <form onSubmit={handleCommentSubmit} className="mb-8">
          <textarea
            rows="3"
            required
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your perspective on this work..."
            className="w-full text-sm p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent focus:outline-none focus:border-green-500 mb-2 resize-none"
          />
          <button type="submit" className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 font-medium text-xs px-4 py-2 rounded-lg hover:bg-green-500 dark:hover:bg-green-400 dark:hover:text-white transition-colors">
            Post Comment
          </button>
        </form>

        <div className="space-y-4">
          {comments.map(c => (
            <div key={c.id} className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl text-xs md:text-sm">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-slate-800 dark:text-slate-200">{c.user}</span>
                <span className="text-[10px] text-slate-400">{c.date}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}