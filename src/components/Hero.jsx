import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowUpRight } from 'lucide-react';

export default function Hero({ post, onPostSelect }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-900 group cursor-pointer bg-slate-50 dark:bg-slate-900"
      onClick={() => onPostSelect(post.id)}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
        
        {/* Large Image Aspect */}
        <div className="lg:col-span-7 overflow-hidden h-[340px] lg:h-[500px]">
          <img 
            src={post.image} 
            alt={post.title} 
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
          />
        </div>

        {/* Article Details Context */}
        <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between h-full">
          <div>
            <span className="inline-block px-3 py-1 bg-green-50 dark:bg-green-950/50 text-green-600 dark:text-green-400 text-xs font-semibold tracking-wider uppercase rounded-full mb-6">
              {post.category}
            </span>
            <h1 className="text-2xl lg:text-4xl font-serif font-bold tracking-tight text-slate-900 dark:text-white leading-tight mb-4 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
              {post.title}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm lg:text-base leading-relaxed line-clamp-3 mb-6">
              {post.excerpt}
            </p>
          </div>

          <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={post.author.avatar} alt={post.author.name} className="h-10 w-10 rounded-full object-cover" />
              <div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{post.author.name}</p>
                <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-0.5">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span className="flex items-center"><Clock className="h-3 w-3 mr-1" />{post.readingTime}</span>
                </div>
              </div>
            </div>
            
            <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 group-hover:bg-green-500 group-hover:text-white dark:group-hover:bg-green-500 transition-all duration-300">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

        </div>
      </div>
    </motion.div>
  );
}