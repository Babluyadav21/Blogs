import React, { useState, useEffect } from 'react';
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BlogGrid from "../components/BlogGrid";
import Sidebar from "../components/Sidebar";
import Newsletter from "../components/Newsletter";
// import Footer from "../components/Footer";
import BlogDetails from "../components/BlogDetails";
import { BLOG_POSTS } from "../data/mockData";
import BookCollection from './BookCollection';
// import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function Home() {
    const [darkMode, setDarkMode] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [activePostId, setActivePostId] = useState(null);
    const [showAllPosts, setShowAllPosts] = useState(false);

    // Toggle theme dark mode class on HTML document
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    // Filtering Logic
    const filteredPosts = BLOG_POSTS.filter(post => {
        const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });


    const displayedPosts =
        selectedCategory === "All" && !showAllPosts
            ? filteredPosts.slice(0, 4)
            : filteredPosts;

    const featuredPost = BLOG_POSTS.find(p => p.featured) || BLOG_POSTS[0];

    // Navigate back to home view
    const handleNavigateHome = () => {
        setActivePostId(null);
        setSelectedCategory("All");
        setSearchQuery("");
        setShowAllPosts(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
            <Navbar
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onNavigateHome={handleNavigateHome}
            />

            <main className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {activePostId ? (
                    <BlogDetails
                        postId={activePostId}
                        posts={BLOG_POSTS}
                        onBack={handleNavigateHome}
                        onPostSelect={setActivePostId}
                    />
                ) : (
                    <>
                        {/* Show Hero only if we aren't heavily searching or filtering */}
                        {searchQuery === "" && selectedCategory === "All" && (
                            <Hero post={featuredPost} onPostSelect={setActivePostId} />
                        )}

                        {/* Layout Split: Main Grid + Sidebar */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
                            <div className="lg:col-span-8">
                                <BlogGrid
                                    posts={displayedPosts}
                                    onPostSelect={setActivePostId}
                                    selectedCategory={selectedCategory}
                                    setSelectedCategory={setSelectedCategory}
                                />

                                {selectedCategory === "All" && filteredPosts.length > 4 && (
                                    <div className="mt-10 flex justify-center">
                                        <button
                                            onClick={() => setShowAllPosts(!showAllPosts)}
                                            className="px-6 py-3 rounded-full bg-green-600 text-white hover:bg-green-700 transition"
                                        >
                                            {showAllPosts ? "View Less" : "View More"}
                                        </button>
                                    </div>
                                )}
                            </div>
                            <aside className="lg:col-span-4 space-y-12">
                                <Sidebar
                                    onSelectCategory={(cat) => { setSelectedCategory(cat); window.scrollTo({ top: 400, behavior: 'smooth' }); }}
                                    onPostSelect={setActivePostId}
                                />
                            </aside>
                        </div>
                         <BookCollection />
                        <Newsletter />
                    </>
                )}
            </main>

            {/* <Footer onNavigateHome={handleNavigateHome} /> */}
        </div>
    );
}