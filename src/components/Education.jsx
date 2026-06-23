// src/components/Education.jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { education } from "../data/portfolioData";

const greenColors = [
  "from-emerald-600 to-green-400",
  "from-teal-500 to-emerald-400",
  "from-green-600 to-lime-400",
];

export default function Education() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-title"
        >
          Education
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="section-subtitle"
        >
          Academic foundation and qualifications
        </motion.p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-transparent" />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="relative flex gap-6"
              >
                {/* Icon */}
                <div className="flex-shrink-0 z-10">
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${greenColors[i]} flex items-center justify-center text-2xl shadow-lg shadow-primary-500/15`}
                  >
                    {edu.icon}
                  </motion.div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex-1 glass-card p-5 glow-border relative overflow-hidden"
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b ${greenColors[i]}`} />
                  <div className="pl-3">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm">
                        {edu.degree}
                      </h3>
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r ${greenColors[i]} text-white whitespace-nowrap`}>
                        {edu.duration}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">{edu.institution}</p>
                    <span className={`inline-flex items-center gap-1 text-sm font-bold bg-gradient-to-r ${greenColors[i]} bg-clip-text text-transparent`}>
                      🏅 {edu.score}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
