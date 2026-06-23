// src/components/Projects.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiGithub, FiExternalLink, FiTerminal } from "react-icons/fi";
import { projects } from "../data/portfolioData";

const allTechs = ["All", ...new Set(projects.flatMap((p) => p.tech))];

const greenColors = [
  "from-emerald-600 to-green-400",
  "from-teal-600 to-emerald-400",
  "from-green-600 to-lime-400",
];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const filtered = filter === "All" ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-title"
        >
          Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="section-subtitle"
        >
          Things I've built — end to end
        </motion.p>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {allTechs.map((tech) => (
            <button
              key={tech}
              onClick={() => setFilter(tech)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                filter === tech
                  ? "bg-primary-500 border-primary-500 text-white shadow-lg shadow-primary-500/25"
                  : "border-primary-500/20 bg-primary-500/5 text-primary-600 dark:text-primary-400 hover:border-primary-500/40"
              }`}
            >
              {tech}
            </button>
          ))}
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="glass-card flex flex-col group relative overflow-hidden glow-border"
              >
                {/* Top gradient bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${greenColors[i % greenColors.length]}`} />

                <div className="p-6 flex flex-col flex-1">
                  {/* Terminal header */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${greenColors[i % greenColors.length]} flex items-center justify-center text-xl shadow-md group-hover:scale-110 transition-transform`}>
                      {project.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <FiTerminal size={11} className="text-primary-500" />
                        <span className="font-mono text-[10px] text-gray-400">project_{project.id.toString().padStart(2,"0")}</span>
                      </div>
                      <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm leading-tight">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed mb-3 flex-1">
                    {project.description}
                  </p>

                  {/* Feature list */}
                  <ul className="space-y-1 mb-4">
                    {project.longDescription.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="mt-1 text-primary-500 font-mono">›</span>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-badge">{t}</span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4 pt-3 border-t border-gray-100 dark:border-primary-500/10">
                    <a
                      href={project.github}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors"
                    >
                      <FiGithub size={14} /> GitHub
                    </a>
                    <a
                      href={project.demo}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors"
                    >
                      <FiExternalLink size={14} /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
