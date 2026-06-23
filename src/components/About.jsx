// src/components/About.jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiCpu, FiLayers, FiCode, FiZap } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

const highlights = [
  { icon: <FiCpu size={18} />,    label: "AI & Machine Learning",    color: "text-emerald-500" },
  { icon: <FiLayers size={18} />, label: "Full Stack Development",    color: "text-green-400" },
  { icon: <FiCode size={18} />,   label: "Software Engineering",      color: "text-lime-400" },
  { icon: <FiZap size={18} />,    label: "Continuous Innovation",     color: "text-teal-400" },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          About Me
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="section-subtitle"
        >
          Developer. Problem-solver. AI enthusiast.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left – Avatar card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <div className="glass-card p-8 relative overflow-hidden glow-border">
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent rounded-2xl" />

              {/* Avatar with spinning border */}
              <div className="flex justify-center mb-6">
                <div className="relative w-36 h-36">
                  {/* Spinning conic gradient ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "conic-gradient(from 0deg, #22c55e, #34d399, #86efac, transparent, transparent, #22c55e)",
                      padding: "3px",
                    }}
                  />
                  <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center text-4xl font-extrabold text-white shadow-xl animate-float">
                    GR
                  </div>
                </div>
              </div>

              <div className="relative text-center space-y-2">
                <h3 className="text-xl font-bold gradient-text">{personalInfo.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{personalInfo.college}</p>
                <div className="inline-flex items-center gap-2 mt-2 px-5 py-2 rounded-full border border-primary-500/30 bg-primary-500/5">
                  <span className="text-2xl font-extrabold gradient-text">{personalInfo.cgpa}</span>
                  <span className="text-sm text-gray-400">CGPA</span>
                </div>

                {/* Mini terminal line */}
                <p className="font-mono text-xs text-primary-500 dark:text-primary-400 mt-3">
                  $ echo "B.Tech AI & ML · 2023–2027"
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right – Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="space-y-5"
          >
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              I'm a{" "}
              <span className="font-semibold text-primary-500">B.Tech CS (AI & ML)</span>{" "}
              student at BVRIT Hyderabad, maintaining a CGPA of{" "}
              <span className="font-bold gradient-text">{personalInfo.cgpa}</span>. I love building
              technology that's both intelligent and impactful.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
              From full-stack platforms with Spring Boot & React to training CNN models for
              image processing — I enjoy every layer of the stack. I believe in clean code,
              meaningful design, and shipping things that matter.
            </p>

            {/* Highlight grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  whileHover={{ scale: 1.03, x: 4 }}
                  className="flex items-center gap-3 glass-card px-4 py-3 glow-border"
                >
                  <span className={h.color}>{h.icon}</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {h.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
