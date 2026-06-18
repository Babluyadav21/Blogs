import Counter from "../components/Counter";
import { FiAward, FiBookOpen, FiUsers } from "react-icons/fi";

import {
  FiCpu,
  FiBriefcase,
  FiTrendingUp,
  FiHeart,
  FiCode,
  FiTarget,
  FiGlobe,
  FiLayers,
} from "react-icons/fi";

const topics = [
  {
    title: "Technology",
    icon: <FiCpu />,
  },
  {
    title: "Business",
    icon: <FiBriefcase />,
  },
  {
    title: "Productivity",
    icon: <FiTrendingUp />,
  },
  {
    title: "Lifestyle",
    icon: <FiHeart />,
  },
  {
    title: "AI & Innovation",
    icon: <FiLayers />,
  },
  {
    title: "Web Development",
    icon: <FiCode />,
  },
  {
    title: "Career Growth",
    icon: <FiTarget />,
  },
  {
    title: "Digital Marketing",
    icon: <FiGlobe />,
  },
];

export default function About() {
  return (
    <section className="pt-32 py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="mt-4 text-xl lg:text-4xl font-serif font-bold text-green-500 dark:text-white">
            Empowering Curious Minds Through Quality Content
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-slate-500 dark:text-slate-400 text-md leading-relaxed">
            We create insightful articles, practical guides, and thoughtful
            stories that help readers stay informed, learn new skills, and grow
            both personally and professionally.
          </p>
        </div>

        {/* Main Content */}
        <div className="mt-20 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200"
              alt="Blog Team"
              className="w-full h-[500px] object-cover rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <h3 className="text-xl lg:text-3xl font-serif font-bold text-slate-900 dark:text-white mb-6">
              Why We Started
            </h3>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed ">
              In a world filled with information overload, finding reliable,
              well-researched, and actionable content has become increasingly
              difficult. Our mission is to bridge that gap by publishing
              articles that are accurate, engaging, and genuinely useful.
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              Whether you're exploring technology, productivity, business,
              lifestyle, or personal development, our goal is to provide content
              that inspires learning and sparks meaningful conversations.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <h4 className="text-xl lg:text-3xl font-bold text-green-500 dark:text-white ">
                  <Counter end={500} />+
                </h4>
                <p className="text-slate-600 dark:text-slate-400 mt-2">
                  Published Articles
                </p>
              </div>

              <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 ">
                <h4 className="text-xl lg:text-3xl font-bold text-green-500 dark:text-white">
                  <Counter end={50} />K+
                </h4>
                <p className="text-slate-600 dark:text-slate-400 mt-2">
                  Monthly Readers
                </p>
              </div>

              <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <h4 className="text-xl lg:text-3xl font-bold text-green-500 dark:text-white">
                  <Counter end={100} />+
                </h4>
                <p className="text-slate-600 dark:text-slate-400 mt-2">
                  Expert Contributors
                </p>
              </div>

              <div className="p-6 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <h4 className="text-xl lg:text-3xl font-bold text-green-500 dark:text-white">
                  <Counter end={4.9} />★
                </h4>
                <p className="text-slate-600 dark:text-slate-400 mt-2">
                  Reader Satisfaction
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-xl lg:text-3xl font-serif font-bold text-slate-900 dark:text-white">
              Our Core Values
            </h2>

            <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              These principles guide every article we publish and every experience we
              create for our readers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FiAward size={28} />,
                title: "Quality First",
                desc: "Every article is carefully researched, reviewed, and written to deliver maximum value to our readers.",
              },
              {
                icon: <FiBookOpen size={28} />,
                title: "Continuous Learning",
                desc: "We believe knowledge should be accessible, practical, and useful for everyone.",
              },
              {
                icon: <FiUsers size={28} />,
                title: "Community Driven",
                desc: "Our readers are at the heart of everything we create, helping us shape better content every day.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 hover:-translate-y-3 hover:border-green-500 hover:shadow-2xl transition-all duration-500"
              >
                {/* Top Line */}
                <div className="absolute top-0 left-0 h-1 w-full bg-green-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                {/* Glow */}
                <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-500/10 flex items-center justify-center text-green-600 mb-6">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 leading-8">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What We Cover */}
        <div className="mt-28">
          <div className="text-center mb-14">
            <span className="text-green-500 font-medium uppercase tracking-widest">
              Topics
            </span>

            <h2 className="mt-4 text-xl lg:text-3xl font-serif font-bold text-slate-900 dark:text-white">
              What We Cover
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-slate-600 dark:text-slate-400">
              Explore practical insights, industry trends, and expert knowledge across
              a variety of subjects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">
            {topics.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 min-h-[220px] hover:-translate-y-3 hover:border-green-500 hover:shadow-2xl transition-all duration-500"
              >
                {/* Number */}
                <span className="absolute top-4 right-5 text-6xl font-bold text-slate-100 dark:text-slate-800">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-500/10 flex items-center justify-center text-green-600 text-2xl mb-6">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-400 leading-7">
                  Explore curated articles, tutorials, and insights related to{" "}
                  {item.title.toLowerCase()}.
                </p>

                {/* Hover Line */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-green-500 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Facts */}
        <div className="mt-24">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-10">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <h3 className="text-4xl mb-3">☕</h3>
                <h4 className="text-2xl font-bold text-green-500">
                  10,000+
                </h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Cups of Coffee
                </p>
              </div>

              <div>
                <h3 className="text-4xl mb-3">✍️</h3>
                <h4 className="text-2xl font-bold text-green-500">
                  2M+
                </h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Words Written
                </p>
              </div>

              <div>
                <h3 className="text-4xl mb-3">🌎</h3>
                <h4 className="text-2xl font-bold text-green-500">
                  50+
                </h4>
                <p className="text-slate-600 dark:text-slate-400">
                  Countries Reached
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-28">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="text-green-500 uppercase tracking-[0.2em] text-sm font-semibold">
              Support
            </span>

            <h2 className="mt-4 text-xl lg:text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-slate-600 dark:text-slate-400 leading-relaxed">
              Find answers to the most common questions about our content, publishing
              process, and community.
            </p>
          </div>

          {/* FAQ List */}
          <div className="max-w-4xl mx-auto space-y-3 ">
            {[
              {
                q: "How often do you publish new content?",
                a: "We publish fresh articles every week covering technology, productivity, business, and lifestyle topics.",
              },
              {
                q: "Can I contribute to the blog?",
                a: "Yes, we welcome guest contributors and industry experts who can provide valuable insights to our readers.",
              },
              {
                q: "Are all articles free to read?",
                a: "Absolutely. Our goal is to make high-quality knowledge accessible to everyone.",
              },
              {
                q: "How can I stay updated?",
                a: "Subscribe to our newsletter and follow our social channels for the latest updates and announcements.",
              },
            ].map((faq, index) => (
              <details
                key={index}
                className="group overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-green-500 hover:shadow-[0_15px_40px_rgba(34,197,94,0.08)] transition-all duration-300"
              >
                <summary className="list-none cursor-pointer p-4 flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    {/* Number */}
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 dark:bg-green-500/10 text-green-600 font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Question */}
                    <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white">
                      {faq.q}
                    </h3>
                  </div>

                  {/* Plus Icon */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 group-open:bg-green-500 transition-all duration-300">
                    <span className="text-xl font-bold text-slate-700 dark:text-white group-open:text-white group-open:rotate-45 transition-transform duration-300">
                      +
                    </span>
                  </div>
                </summary>

                {/* Answer */}
                <div className="px-7 pb-7">
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-5">
                    <p className="text-slate-600 dark:text-slate-400 leading-8">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}