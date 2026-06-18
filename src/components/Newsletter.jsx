import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email.trim()) {
      setSubmitted(true);
      setEmail("");

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <section className="py-16 px-1 sm:px-6 lg:px-12 xl:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[40px] border border-green-100 dark:border-slate-800 bg-gradient-to-br from-green-50 via-white to-emerald-50/40 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 p-8 md:p-14">

          {/* Decorative Blurs */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-green-400/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#123A4A]/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">

            {/* Icon */}
            <div className="inline-flex items-center justify-center w-10 h-10 md:w-15 md:h-15 rounded-2xl bg-white dark:bg-slate-800 shadow-md mb-6">
              <Mail className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-green-500" />
            </div>

            {/* Heading */}
            <h2 className="font-serif text-2xl md:text-5xl font-bold text-[#123A4A] dark:text-white leading-tight">
              Stay Ahead With Weekly Insights
            </h2>

            <p className="mt-5 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Join thousands of readers receiving practical guides, AI updates,
              productivity frameworks, and actionable insights delivered
              directly to their inbox every week.
            </p>

            {/* Benefits */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[
                "Weekly Insights",
                "AI & Tech Updates",
                "Productivity Tips",
                "Career Growth",
                "No Spam",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  ✓ {item}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap justify-center gap-10">
              <div>
                <h3 className="text-3xl font-bold text-[#123A4A] dark:text-white">
                  24K+
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Subscribers
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#123A4A] dark:text-white">
                  500+
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Articles
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#123A4A] dark:text-white">
                  4.9★
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Reader Rating
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="mt-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 font-medium"
                >
                  🎉 Thanks for subscribing! Check your inbox.
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="max-w-xl mx-auto flex flex-col sm:flex-row gap-3"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-5 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:border-green-500 dark:focus:border-green-400"
                  />

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="px-8 py-4 rounded-2xl bg-[#123A4A] hover:bg-[#0d2f3c] text-white font-semibold transition-all shadow-lg"
                  >
                    Subscribe
                  </motion.button>
                </form>
              )}

              {/* Privacy Text */}
              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
                🔒 We respect your privacy. No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}