"use client";

import { motion } from "framer-motion";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { PageTransition, staggerContainer, fadeInUp } from "@/components/page-transition";

const blogPosts = [
  {
    title: "Building Scalable AI Pipelines with FastAPI",
    excerpt: "Learn how to architect efficient ML inference pipelines that can handle thousands of concurrent requests.",
    category: "AI/ML",
    readTime: "8 min read",
    date: "Coming Soon",
  },
  {
    title: "From Monolith to Microservices: A Practical Guide",
    excerpt: "A comprehensive walkthrough of migrating legacy applications to modern microservices architecture.",
    category: "Architecture",
    readTime: "12 min read",
    date: "Coming Soon",
  },
  {
    title: "Optimizing React Performance at Scale",
    excerpt: "Deep dive into advanced React optimization techniques for enterprise-level applications.",
    category: "Frontend",
    readTime: "10 min read",
    date: "Coming Soon",
  },
];

export default function BlogPage() {
  return (
    <PageTransition>
      <section className="min-h-screen px-6 md:px-12 lg:px-24 py-20" data-testid="blog-section">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-widest text-blue-400 mb-4">Thoughts & Insights</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Blog</h1>
            <p className="text-slate-400 light:text-slate-600 max-w-2xl mx-auto">
              Sharing knowledge and experiences from my journey in software engineering and AI/ML.
            </p>
          </motion.div>

          {/* Coming Soon Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="glass rounded-2xl p-8 mb-12 text-center"
            data-testid="blog-coming-soon"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-semibold text-slate-100 light:text-slate-900 mb-3">
              Blog Coming Soon!
            </h2>
            <p className="text-slate-400 light:text-slate-600 max-w-lg mx-auto">
              I'm working on sharing detailed insights, tutorials, and experiences from my software engineering journey. 
              Stay tuned for articles on AI/ML, full-stack development, and best practices.
            </p>
          </motion.div>

          {/* Preview Posts */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-slate-300 light:text-slate-700 mb-6">
              Upcoming Articles
            </h3>

            {blogPosts.map((post, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.01, x: 10 }}
                className="glass rounded-2xl p-6 cursor-pointer hover:glow transition-all duration-300 opacity-70"
                data-testid={`blog-post-preview-${index}`}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-grow">
                    <div className="flex flex-wrap gap-3 mb-3">
                      <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full">
                        {post.category}
                      </span>
                      <span className="px-3 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-slate-200 light:text-slate-800 mb-2">
                      {post.title}
                    </h4>
                    <p className="text-sm text-slate-400 light:text-slate-600">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="text-sm text-cyan-400 font-medium">{post.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Newsletter Signup Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-16"
          >
            <div className="glass rounded-2xl p-8 text-center">
              <h3 className="text-xl font-semibold text-slate-100 light:text-slate-900 mb-4">
                Get Notified
              </h3>
              <p className="text-slate-400 light:text-slate-600 mb-6 max-w-md mx-auto">
                Subscribe to receive updates when new articles are published.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-grow px-4 py-3 bg-slate-800/50 light:bg-slate-100 border border-slate-700/50 light:border-slate-300 rounded-xl text-slate-200 light:text-slate-800 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                  data-testid="newsletter-email-input"
                  disabled
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 opacity-50 cursor-not-allowed"
                  disabled
                  data-testid="newsletter-subscribe-btn"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
