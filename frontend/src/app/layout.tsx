import type { Metadata } from "next";
import { ClientLayout } from "./client-layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suneetha Tadi | Software Engineer - Full-Stack & AI/ML",
  description:
    "Dynamic Software Engineer with over 3 years of experience in architecting scalable full-stack web applications and microservices. Expertise in React, Spring Boot, FastAPI, and AI/ML technologies.",
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI/ML Engineer",
    "React",
    "Spring Boot",
    "FastAPI",
    "TensorFlow",
    "Python",
    "Java",
    "Machine Learning",
  ],
  authors: [{ name: "Suneetha Tadi" }],
  openGraph: {
    title: "Suneetha Tadi | Software Engineer - Full-Stack & AI/ML",
    description:
      "Dynamic Software Engineer with over 3 years of experience in architecting scalable full-stack web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
