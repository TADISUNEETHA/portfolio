"use client";

import { useState, useEffect, ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollToTop } from "@/components/scroll-to-top";

export function ClientLayout({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("light", savedTheme === "light");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("light", newTheme === "light");
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#020617]">
        <main className="pt-24">{children}</main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === "light" ? "bg-[#F8FAFC]" : "bg-[#020617]"}`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="pt-24">{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
