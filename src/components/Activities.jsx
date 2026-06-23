// src/components/Activities.jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { activities } from "../data/portfolioData";

const greenColors = [
  "from-emerald-600 to-green-400",
  "from-teal-600 to-emerald-400",
  "from-green-600 to-lime-400",
  "from-emerald-500 to-teal-400",
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.11 } } };
const item = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function Activities() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="activities" className="py-24 relative bg-gray-50/40 dark:bg-[#071a0e]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-title"
        >
          Activities & Involvement
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="section-subtitle"
        >
          Clubs, workshops, and community beyond the classroom
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {activities.map((act, i) => (
            <motion.div
              key={act.title}
              variants={item}
              whileHover={{ y: -8 }}
              className="glass-card p-6 text-center group cursor-default glow-border relative overflow-hidden"
            >
              {/* Top bar */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${greenColors[i % greenColors.length]}`} />

              <motion.div
                whileHover={{ rotate: 8, scale: 1.15 }}
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${greenColors[i % greenColors.length]} flex items-center justify-center text-2xl shadow-lg shadow-primary-500/20 mx-auto mb-4`}
              >
                {act.icon}
              </motion.div>
              <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2 text-sm leading-snug">
                {act.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                {act.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
