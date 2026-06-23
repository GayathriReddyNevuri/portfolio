// src/components/Skills.jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skills } from "../data/portfolioData";

// All green-family gradients per card
const greenGradients = [
  "from-emerald-600 to-green-400",
  "from-green-500 to-lime-400",
  "from-teal-600 to-emerald-400",
  "from-lime-600 to-green-400",
  "from-emerald-500 to-teal-400",
  "from-green-700 to-emerald-500",
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" className="py-24 relative bg-gray-50/40 dark:bg-[#071a0e]/40">
      {/* Faint section bg pattern */}
      <div className="absolute inset-0 opacity-30 dark:opacity-10 pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(34,197,94,0.08) 0%, transparent 60%)" }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-title"
        >
          Skills & Tech Stack
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="section-subtitle"
        >
          Tools and technologies I work with regularly
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.category}
              variants={item}
              whileHover={{ y: -6 }}
              className="glass-card p-5 group relative overflow-hidden glow-border"
            >
              {/* Left accent stripe */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${greenGradients[idx % greenGradients.length]} rounded-l-2xl`} />

              <div className="pl-3">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${greenGradients[idx % greenGradients.length]} flex items-center justify-center text-lg shadow-md group-hover:scale-110 transition-transform`}
                  >
                    {skill.icon}
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-gray-100 text-sm">
                    {skill.category}
                  </h3>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.3 + i * 0.04 }}
                      className="px-2.5 py-0.5 text-xs font-semibold rounded-full border border-primary-500/20 bg-primary-500/5 text-primary-600 dark:text-primary-400"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
