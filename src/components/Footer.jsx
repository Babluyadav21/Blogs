import React from "react";
import { Leaf, Mail } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

export default function Footer({ onNavigateHome }) {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div
              onClick={onNavigateHome}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Leaf className="h-6 w-6 text-green-500" />
              <span className="font-serif text-2xl font-bold text-[#123A4A] dark:text-white">
                Mindful Living
              </span>
            </div>

            <p className="mt-5 text-slate-600 dark:text-slate-400 leading-relaxed">
              Helping readers discover thoughtful insights, practical
              knowledge, and meaningful ideas through high-quality content.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-green-500 text-white hover:border-green-500 transition-all duration-300"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-green-500 text-white hover:border-green-500 transition-all duration-300"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-green-500 text-white hover:border-green-500 transition-all duration-300"
              >
                <FaXTwitter size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-green-500 text-white hover:border-green-500 transition-all duration-300"
              >
                <FaLinkedinIn size={16} />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-green-500 text-white hover:border-green-500 transition-all duration-300"
              >
                <FaYoutube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-600 dark:text-slate-400">
              <li>
                <a href="#" className="hover:text-green-500 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-500 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-500 transition">
                  Blog
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-slate-600 dark:text-slate-400">
              <li>
                <a href="#" className="hover:text-green-500 transition">
                  Technology
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-500 transition">
                  Business
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-500 transition">
                  Productivity
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-green-500 transition">
                  Lifestyle
                </a>
              </li>
            </ul>
          </div>

          {/* Contact / CTA */}
          <div>
            <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-5">
              Stay Connected
            </h3>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
              Subscribe and get the latest articles, insights, and resources
              delivered to your inbox.
            </p>

            <form className="mt-6 space-y-3">
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500"
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-green-500 dark:focus:border-green-400 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#123A4A] hover:bg-[#0d2f3c] text-white py-3 rounded-xl font-medium transition-all duration-300 hover:shadow-lg"
              >
                Subscribe Free
              </button>

              <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                🔒 No spam. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-500">
            © 2026 Mindful Living. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6 text-sm text-slate-500 dark:text-slate-500">
            <a href="#" className="hover:text-green-500 transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-green-500 transition">
              Terms of Service
            </a>

            <a href="#" className="hover:text-green-500 transition">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}