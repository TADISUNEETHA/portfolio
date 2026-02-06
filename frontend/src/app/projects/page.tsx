"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Github, Sparkles } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { PageTransition, staggerContainer, fadeInUp } from "@/components/page-transition";

export default function ProjectsPage() {
  const { projects } = portfolioData;

  return (
    <PageTransition>
      <section className="min-h-screen px-6 md:px-12 lg:px-24 py-20" data-testid="projects-section">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-widest text-blue-400 mb-4">Portfolio</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Featured Projects</h1>
            <p className="text-slate-400 light:text-slate-600 max-w-2xl mx-auto">
              A collection of innovative projects spanning AI/ML, full-stack development, and cutting-edge technologies.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`group glass rounded-2xl overflow-hidden hover:glow transition-all duration-300 ${
                  project.featured ? "md:col-span-2" : ""
                }`}
                data-testid={`project-card-${index}`}
              >
                {/* Project Image */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />

                  {/* Featured Badge */}
                  {project.featured && (
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs font-medium rounded-full flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </motion.span>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-100 light:text-slate-900 mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 light:text-slate-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Achievements */}
                  <div className="mb-4">
                    {project.achievements.map((achievement, achIndex) => (
                      <p
                        key={achIndex}
                        className="text-sm text-slate-500 light:text-slate-500 leading-relaxed"
                      >
                        <span className="text-cyan-400">→</span> {achievement}
                      </p>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 light:bg-slate-200 border border-slate-700/50 light:border-slate-300 rounded-lg text-sm text-slate-300 light:text-slate-700 hover:border-blue-500/50 transition-all duration-300"
                      data-testid={`project-github-${index}`}
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg text-sm text-blue-400 hover:border-blue-500/60 transition-all duration-300"
                      data-testid={`project-demo-${index}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
