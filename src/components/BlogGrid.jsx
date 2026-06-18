import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { CATEGORIES } from '../data/mockData';

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

export default function BlogGrid({
    posts,
    onPostSelect,
    selectedCategory,
    setSelectedCategory,
    showAllPosts,
    setShowAllPosts
}) {
    return (
        <section>
            {/* Dynamic Filter Pill Header */}
            <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-100 dark:border-slate-900 pb-5 ">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-xs md:text-sm px-4 py-2 rounded-full font-medium transition-all duration-200 cursor-pointer ${selectedCategory === cat
                            ? 'bg-green-500 text-white shadow-sm shadow-green-500/20'
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Main Grid Node */}
            {posts.length === 0 ? (
                <div className="text-center py-20 text-slate-400">No matching articles found.</div>
            ) : (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {posts.map((post) => (
                        <motion.div
                            key={post.id}
                            variants={cardVariants}
                            whileHover={{ y: -6 }}
                            onClick={() => {
                                onPostSelect(post.id);
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth"
                                });
                            }}
                            className="group bg-white dark:bg-slate-950 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-900 cursor-pointer flex flex-col justify-between h-full"
                        >
                            <div>
                                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                                    />
                                    <span className="absolute top-4 left-4 px-2.5 py-1 bg-green-500/70 dark:bg-slate-900/95 backdrop-blur text-[11px] font-bold tracking-wider text-white/95 dark:text-slate-200 uppercase rounded-md shadow-sm">
                                        {post.category}
                                    </span>
                                </div>

                                <div className="p-6">
                                    <h3 className="font-serif text-lg md:text-xl font-bold text-slate-900 dark:text-white group-hover:text-green-500 dark:group-hover:text-green-400 transition-colors line-clamp-2 mb-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm line-clamp-2 leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                </div>
                            </div>

                            <div className="px-6 pb-6 pt-4 flex items-center justify-between border-t border-slate-50 dark:border-slate-900/50">
                                <span className="text-[11px] font-medium text-green-500">{post.date}</span>
                                <span className="flex items-center text-[11px] font-medium text-slate-400">
                                    <Clock className="h-3 w-3 mr-1" /> {post.readingTime}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </section>
    );
}