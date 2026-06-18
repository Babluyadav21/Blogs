import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import CursorFollower from "./components/CursorFollower";
import ChatBot from "./components/ChatBot";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Writer from "./pages/Writer";
import NewsletterPage from "./pages/NewsletterPage";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Apply dark mode globally
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <>
    <ChatBot />
    <CursorFollower />
      {/* ✅ Navbar stays global */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/writer" element={<Writer />} />
        <Route path="/newsletter" element={<NewsletterPage />} />
      </Routes>

      {/* Optional global footer */}
      <Footer />
    </>
  );
}