"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Heart } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "@/lib/data";

const socialLinks = [
  { icon: Linkedin, href: portfolioData.contact.socialLinks.linkedin, label: "LinkedIn" },
  { icon: Github, href: portfolioData.contact.socialLinks.github, label: "GitHub" },
  { icon: Twitter, href: portfolioData.contact.socialLinks.twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="border-t border-slate-800/50 bg-[#020617]"
      data-testid="footer"
    >
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300"
              data-testid="footer-logo"
            >
              Suneetha Tadi
            </Link>
            <p className="text-slate-500 text-sm mt-2">
              Software Engineer – Full-Stack & AI/ML
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-full bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-300"
                data-testid={`footer-social-${social.label.toLowerCase()}`}
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 text-slate-400 hover:text-blue-400" />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800/50 text-center">
          <p className="text-slate-500 text-sm flex items-center justify-center gap-1">
            © {new Date().getFullYear()} Suneetha Tadi. Built with Next.js &{" "}
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
