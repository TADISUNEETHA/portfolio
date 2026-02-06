"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { PageTransition, staggerContainer, fadeInUp } from "@/components/page-transition";

export default function ExperiencePage() {
  const { experience } = portfolioData;

  return (
    <PageTransition>
      <section className="min-h-screen px-6 md:px-12 lg:px-24 py-20" data-testid="experience-section">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-widest text-blue-400 mb-4">Career Journey</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Work Experience</h1>
            <p className="text-slate-400 light:text-slate-600 max-w-2xl mx-auto">
              Over 3 years of building scalable applications across fintech, education, and enterprise sectors.
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="relative"
          >
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent md:transform md:-translate-x-1/2" />

            {experience.map((exp, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`relative mb-12 md:mb-16 ${index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%] md:ml-auto"}`}
              >
                {/* Timeline Node */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 + 0.3, duration: 0.3 }}
                  className="absolute left-0 md:left-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-[#020617] light:border-[#F8FAFC] shadow-lg shadow-blue-500/50 md:transform md:-translate-x-1/2 -translate-y-1"
                />

                {/* Content Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`glass rounded-2xl p-6 ml-8 md:ml-0 ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"} hover:glow transition-all duration-300`}
                  data-testid={`experience-card-${index}`}
                >
                  <div className={`flex flex-wrap items-center gap-3 mb-4 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {exp.dates}
                    </span>
                    <span className="px-3 py-1 bg-slate-700/50 text-slate-400 text-xs rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-100 light:text-slate-900 mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-blue-400 font-medium mb-4 flex items-center gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}">
                    <Briefcase className="w-4 h-4" />
                    {exp.company}
                  </p>

                  <ul className={`space-y-3 ${index % 2 === 0 ? "md:text-right" : "text-left"}`}>
                    {exp.achievements.map((achievement, achIndex) => (
                      <li
                        key={achIndex}
                        className="text-sm text-slate-400 light:text-slate-600 leading-relaxed"
                      >
                        <span className="text-cyan-400">•</span> {achievement}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
