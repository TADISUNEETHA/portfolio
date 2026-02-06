"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/lib/data";
import { PageTransition, staggerContainer, fadeInUp } from "@/components/page-transition";
import {
  SiPython, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiAngular,
  SiSpringboot, SiFastapi, SiNodedotjs, SiExpress, SiDjango,
  SiDocker, SiKubernetes, SiJenkins, SiGithubactions, SiAmazonwebservices,
  SiPostgresql, SiMongodb, SiMysql, SiRedis, SiElasticsearch,
  SiTensorflow, SiPytorch, SiScikitlearn, SiHuggingface,
  SiGraphql, SiApachekafka, SiRabbitmq, SiPrometheus, SiGrafana, SiTerraform
} from "react-icons/si";
import { FaJava, FaDatabase, FaCode, FaCogs, FaBrain, FaServer } from "react-icons/fa";

const skillIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Python: SiPython,
  Java: FaJava,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  Angular: SiAngular,
  "Spring Boot": SiSpringboot,
  FastAPI: SiFastapi,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  Django: SiDjango,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Jenkins: SiJenkins,
  "GitHub Actions": SiGithubactions,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Redis: SiRedis,
  Elasticsearch: SiElasticsearch,
  TensorFlow: SiTensorflow,
  PyTorch: SiPytorch,
  "Scikit-Learn": SiScikitlearn,
  "Hugging Face": SiHuggingface,
  GraphQL: SiGraphql,
  Kafka: SiApachekafka,
  RabbitMQ: SiRabbitmq,
  Prometheus: SiPrometheus,
  Grafana: SiGrafana,
  Terraform: SiTerraform,
};

const categoryConfig = [
  { key: "aiAndMl", title: "AI & Machine Learning", icon: FaBrain, highlight: true },
  { key: "programmingLanguages", title: "Programming Languages", icon: FaCode },
  { key: "frontend", title: "Frontend", icon: SiReact },
  { key: "backendAndApis", title: "Backend & APIs", icon: FaServer },
  { key: "cloudAndDevops", title: "Cloud & DevOps", icon: SiAmazonwebservices },
  { key: "dataAndStorage", title: "Data & Storage", icon: FaDatabase },
  { key: "additional", title: "Additional Tools", icon: FaCogs },
];

export default function SkillsPage() {
  const { skills } = portfolioData;

  return (
    <PageTransition>
      <section className="min-h-screen px-6 md:px-12 lg:px-24 py-20" data-testid="skills-section">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-widest text-blue-400 mb-4">Technical Expertise</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-6">Skills & Technologies</h1>
            <p className="text-slate-400 light:text-slate-600 max-w-2xl mx-auto">
              A comprehensive toolkit spanning full-stack development, cloud infrastructure, and cutting-edge AI/ML technologies.
            </p>
          </motion.div>

          {/* Skills Grid - Bento Style */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {categoryConfig.map((category, categoryIndex) => {
              const CategoryIcon = category.icon;
              const skillList = skills[category.key as keyof typeof skills] as string[];

              return (
                <motion.div
                  key={category.key}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`glass rounded-2xl p-6 hover:glow transition-all duration-300 ${
                    category.highlight ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""
                  }`}
                  data-testid={`skill-category-${category.key}`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-xl ${category.highlight ? "bg-gradient-to-r from-blue-500 to-cyan-400" : "bg-slate-800 light:bg-slate-200"}`}>
                      <CategoryIcon className={`w-5 h-5 ${category.highlight ? "text-white" : "text-blue-400"}`} />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-100 light:text-slate-900">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill, skillIndex) => {
                      const SkillIcon = skillIcons[skill];

                      return (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.03 }}
                          whileHover={{ scale: 1.1, backgroundColor: "rgba(59, 130, 246, 0.2)" }}
                          className="px-3 py-2 bg-slate-800/50 light:bg-slate-100 border border-slate-700/50 light:border-slate-300 rounded-lg text-sm text-slate-300 light:text-slate-700 flex items-center gap-2 cursor-default transition-all duration-200"
                          data-testid={`skill-tag-${skill.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                        >
                          {SkillIcon && <SkillIcon className="w-4 h-4 text-blue-400" />}
                          {skill}
                        </motion.span>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
