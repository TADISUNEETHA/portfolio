"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { PageTransition, staggerContainer, fadeInUp } from "@/components/page-transition";

export default function EducationPage() {
  const { education } = portfolioData;

  return (
    <PageTransition>
      <section className="min-h-screen px-6 md:px-12 lg:px-24 py-20" data-testid="education-section">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-widest text-blue-400 mb-4">Academic Background</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Education</h1>
            <p className="text-slate-400 light:text-slate-600 max-w-2xl mx-auto">
              Strong academic foundation in Computer Science from prestigious institutions.
            </p>
          </motion.div>

          {/* Education Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                className="glass rounded-2xl p-8 hover:glow transition-all duration-300"
                data-testid={`education-card-${index}`}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                      className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30"
                    >
                      <GraduationCap className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex-grow">
                    <h3 className="text-xl md:text-2xl font-semibold text-slate-100 light:text-slate-900 mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-blue-400 font-medium text-lg mb-3">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-cyan-400" />
                        {edu.dates}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-16 text-center"
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="text-xl font-semibold text-slate-100 light:text-slate-900 mb-4">
                Continuous Learning
              </h3>
              <p className="text-slate-400 light:text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Beyond formal education, I continuously expand my skills through online courses, 
                certifications, and hands-on projects in emerging technologies like Generative AI, 
                LLMs, and advanced cloud architectures.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
