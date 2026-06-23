// src/components/Achievements.jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { achievements } from "../data/portfolioData";

const greenColors = [
  "from-emerald-600 to-green-400",
  "from-teal-600 to-emerald-400",
  "from-green-600 to-lime-400",
];

export default function Achievements() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="achievements" className="py-24 relative bg-gray-50/40 dark:bg-[#071a0e]/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-title"
        >
          Achievements
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="section-subtitle"
        >
          Milestones earned along the way
        </motion.p>

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-7 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-accent-500 to-transparent md:-translate-x-px" />

          <div className="space-y-10">
            {achievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Dot */}
                <div className="absolute left-7 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.3 }}
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${greenColors[i % greenColors.length]} flex items-center justify-center text-lg shadow-lg shadow-primary-500/20`}
                  >
                    {a.icon}
                  </motion.div>
                </div>

                {/* Spacer */}
                <div className="hidden md:block flex-1" />

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -3 }}
                  className="ml-16 md:ml-0 md:flex-1 glass-card p-6 md:mx-8 glow-border relative overflow-hidden"
                >
                  {/* Top accent */}
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${greenColors[i % greenColors.length]}`} />

                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r ${greenColors[i % greenColors.length]} text-white`}>
                      {a.year}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-gray-800 dark:text-gray-100 mb-1">
                    {a.title}
                  </h3>
                  <p className={`text-sm font-semibold mb-2 bg-gradient-to-r ${greenColors[i % greenColors.length]} bg-clip-text text-transparent`}>
                    {a.subtitle}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    {a.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
