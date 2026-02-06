"use client";

import { motion, Variants, Easing, TargetAndTransition } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Mail, Code2, Brain, Database, Cloud } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { PageTransition, staggerContainer, fadeInUp } from "@/components/page-transition";

const easeOutCubic: Easing = [0.33, 1, 0.68, 1];

export default function Home() {
  const { home } = portfolioData;

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number): TargetAndTransition => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: easeOutCubic,
      },
    }),
  };

  const nameLetters = home.name.split("");

  return (
    <PageTransition>
      <section
        className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-20 relative overflow-hidden"
        data-testid="hero-section"
      >
        {/* Background Effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto w-full relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-2 gap-12 md:gap-20 items-center"
          >
            {/* Left Content */}
            <div className="order-2 md:order-1">
              <motion.p
                variants={fadeInUp}
                className="text-sm uppercase tracking-widest text-blue-400 mb-4"
              >
                Welcome to my portfolio
              </motion.p>

              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                {nameLetters.map((letter, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block text-gradient"
                    style={{ whiteSpace: letter === " " ? "pre" : "normal" }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.span>
                ))}
              </h1>

              <motion.h2
                variants={fadeInUp}
                className="text-xl md:text-2xl font-medium text-slate-300 light:text-slate-600 mb-6"
              >
                {home.title}
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="text-base md:text-lg text-slate-400 light:text-slate-500 leading-relaxed mb-8 max-w-xl"
              >
                {home.summary}
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap gap-4 text-sm text-slate-400 mb-8"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  {home.location}
                </span>
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-400" />
                  {home.email}
                </span>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap gap-4"
              >
                <Link href="/projects">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)" }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-medium rounded-full flex items-center gap-2 shadow-lg shadow-blue-500/30 transition-all duration-300"
                    data-testid="view-projects-btn"
                  >
                    View Projects
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>

                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.02, borderColor: "rgba(59, 130, 246, 0.8)" }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 border border-slate-700 light:border-slate-300 text-slate-300 light:text-slate-700 font-medium rounded-full hover:bg-slate-800/30 light:hover:bg-slate-100 transition-all duration-300"
                    data-testid="contact-btn"
                  >
                    {home.ctaButton}
                  </motion.button>
                </Link>
              </motion.div>
            </div>

            {/* Right Content - Animated Tech Visualization */}
            <motion.div
              variants={fadeInUp}
              className="order-1 md:order-2 flex justify-center"
            >
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                {/* Outer rotating ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-blue-500/30"
                />
                
                {/* Middle pulsing ring */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-4 rounded-full border border-cyan-400/40"
                />
                
                {/* Inner glow */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-8 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 blur-xl"
                />
                
                {/* Center core */}
                <div className="absolute inset-12 rounded-full bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 flex items-center justify-center overflow-hidden">
                  {/* Animated code lines */}
                  <div className="absolute inset-0 opacity-30">
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ x: "-100%", opacity: 0 }}
                        animate={{ x: "200%", opacity: [0, 1, 0] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.4,
                          ease: "linear",
                        }}
                        className="h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"
                        style={{ marginTop: `${12 + i * 14}%` }}
                      />
                    ))}
                  </div>
                  
                  {/* Central icon */}
                  <motion.div
                    animate={{ rotateY: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="relative z-10"
                  >
                    <Brain className="w-16 h-16 md:w-20 md:h-20 text-blue-400" />
                  </motion.div>
                </div>
                
                {/* Orbiting icons */}
                {[
                  { Icon: Code2, delay: 0, color: "text-cyan-400" },
                  { Icon: Database, delay: 2, color: "text-blue-400" },
                  { Icon: Cloud, delay: 4, color: "text-purple-400" },
                ].map(({ Icon, delay, color }, index) => (
                  <motion.div
                    key={index}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear", delay }}
                    className="absolute inset-0"
                    style={{ transformOrigin: "center center" }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: delay / 2 }}
                      className="absolute -top-2 left-1/2 -translate-x-1/2 p-3 rounded-xl bg-slate-900/90 border border-slate-700/50 shadow-lg"
                    >
                      <Icon className={`w-5 h-5 ${color}`} />
                    </motion.div>
                  </motion.div>
                ))}
                
                {/* Floating particles */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={`particle-${i}`}
                    animate={{
                      y: [0, -20, 0],
                      x: [0, Math.sin(i) * 10, 0],
                      opacity: [0.2, 0.8, 0.2],
                    }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                    className="absolute w-2 h-2 rounded-full bg-blue-400/60"
                    style={{
                      top: `${20 + Math.random() * 60}%`,
                      left: `${20 + Math.random() * 60}%`,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
            data-testid="quick-stats"
          >
            {[
              { label: "Years Experience", value: "3+" },
              { label: "Projects Completed", value: "8+" },
              { label: "Technologies", value: "40+" },
              { label: "Companies", value: "5" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass rounded-2xl p-6 text-center hover:glow transition-all duration-300"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
