import React from 'react';
import { BLOG_POSTS, CATEGORIES } from '../data/mockData';
import { ArrowRight } from "lucide-react";
// import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";


export default function Sidebar({ onSelectCategory, onPostSelect }) {
  const popularPosts = BLOG_POSTS.slice(0, 3);
  const coreAuthor = BLOG_POSTS[0].author;

  return (
    <div className="space-y-10">
      
      {/* Profile Card Widget */}
      <div className="p-6 rounded-2xl border border-slate-100 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-900/40 text-center">
        <img 
          src={coreAuthor.avatar} 
          alt={coreAuthor.name} 
          className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-green-500 p-0.5 mb-4"
        />
        <h4 className="font-serif text-base font-bold text-slate-900 dark:text-white">{coreAuthor.name}</h4>
        <p className="text-xs text-slate-400 mb-3 uppercase tracking-widest font-semibold mt-0.5">Editor in Chief</p>
        <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 px-2 mb-4">
          {coreAuthor.bio}
        </p>
        <div className="flex justify-center space-x-3 text-slate-400">
          
        </div>
      </div>

      {/* Popular Posts Widget */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 border-l-2 border-green-500 pl-3">
          Popular Articles
        </h4>
        <div className="space-y-4">
          {popularPosts.map((post) => (
            <div 
              key={post.id} 
              onClick={() => onPostSelect(post.id)}
              className="flex items-center space-x-3 group cursor-pointer"
            >
              <img src={post.image} alt="" className="w-16 h-16 object-cover rounded-xl bg-slate-100 dark:bg-slate-900 flex-shrink-0" />
              <div>
                <h5 className="text-xs md:text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-green-500 transition-colors line-clamp-2">
                  {post.title}
                </h5>
                <span className="text-[10px] text-slate-400 block mt-1">{post.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded Navigation Inline Category Aggregator */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 border-l-2 border-green-500 pl-3">
          Explore Subjects
        </h4>
        <div className="flex flex-col space-y-1">
          {CATEGORIES.filter(c => c !== "All").map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className="flex items-center justify-between w-full text-left py-2 px-3 text-xs md:text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-green-500 transition-all group"
            >
              <span>{cat}</span>
              <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}