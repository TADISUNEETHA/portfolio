"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Linkedin, Github, Twitter, CheckCircle } from "lucide-react";
import { portfolioData } from "@/lib/data";
import { PageTransition, staggerContainer, fadeInUp } from "@/components/page-transition";

const socialLinks = [
  { icon: Linkedin, href: portfolioData.contact.socialLinks.linkedin, label: "LinkedIn", color: "hover:text-blue-500" },
  { icon: Github, href: portfolioData.contact.socialLinks.github, label: "GitHub", color: "hover:text-slate-300" },
  { icon: Twitter, href: portfolioData.contact.socialLinks.twitter, label: "Twitter", color: "hover:text-cyan-400" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <PageTransition>
      <section className="min-h-screen px-6 md:px-12 lg:px-24 py-20" data-testid="contact-section">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-widest text-blue-400 mb-4">Get In Touch</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Contact Me</h1>
            <p className="text-slate-400 light:text-slate-600 max-w-2xl mx-auto">
              Have a project in mind or want to discuss opportunities? I'd love to hear from you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} className="glass rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-slate-100 light:text-slate-900 mb-6">
                  Contact Information
                </h3>

                <div className="space-y-6">
                  <motion.a
                    href={`mailto:${portfolioData.home.email}`}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors"
                    data-testid="contact-email"
                  >
                    <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                      <Mail className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Email</p>
                      <p className="font-medium">{portfolioData.home.email}</p>
                    </div>
                  </motion.a>

                  <motion.a
                    href={`tel:${portfolioData.home.phone}`}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 text-slate-400 light:text-slate-600 hover:text-blue-400 transition-colors"
                    data-testid="contact-phone"
                  >
                    <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                      <Phone className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Phone</p>
                      <p className="font-medium">{portfolioData.home.phone}</p>
                    </div>
                  </motion.a>

                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 text-slate-400 light:text-slate-600"
                    data-testid="contact-location"
                  >
                    <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                      <MapPin className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Location</p>
                      <p className="font-medium">{portfolioData.home.location}</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div variants={fadeInUp} className="glass rounded-2xl p-8">
                <h3 className="text-xl font-semibold text-slate-100 light:text-slate-900 mb-6">
                  Connect With Me
                </h3>

                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-4 rounded-xl bg-slate-800/50 light:bg-slate-100 border border-slate-700/50 light:border-slate-300 text-slate-400 ${social.color} transition-all duration-300 hover:border-blue-500/50`}
                      data-testid={`contact-social-${social.label.toLowerCase()}`}
                      aria-label={social.label}
                    >
                      <social.icon className="w-6 h-6" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-xl font-semibold text-slate-100 light:text-slate-900 mb-6">
                Send a Message
              </h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                  data-testid="contact-success-message"
                >
                  <div className="w-16 h-16 mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-slate-100 light:text-slate-900 mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-slate-400 light:text-slate-600">
                    {portfolioData.contact.submissionMessage}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 light:bg-slate-100 border border-slate-700/50 light:border-slate-300 rounded-xl text-slate-200 light:text-slate-800 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="Your name"
                      data-testid="contact-name-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-800/50 light:bg-slate-100 border border-slate-700/50 light:border-slate-300 rounded-xl text-slate-200 light:text-slate-800 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                      placeholder="your@email.com"
                      data-testid="contact-email-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-slate-800/50 light:bg-slate-100 border border-slate-700/50 light:border-slate-300 rounded-xl text-slate-200 light:text-slate-800 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                      placeholder="Your message..."
                      data-testid="contact-message-input"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-medium rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                    data-testid="contact-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
