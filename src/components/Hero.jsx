// src/components/Hero.jsx
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiEye, FiMessageCircle, FiTerminal } from "react-icons/fi";
import { personalInfo, stats } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.14, duration: 0.65, ease: "easeOut" },
  }),
};

const codeLines = [
  { code: "const passion = 'AI & ML';",         color: "text-emerald-400" },
  { code: "const role    = 'Full Stack Dev';",   color: "text-green-300" },
  { code: "const cgpa    = 9.21;",               color: "text-lime-400" },
  { code: "// Open to opportunities 🚀",         color: "text-gray-500" },
];

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-60 -left-60 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-60 -right-60 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-emerald-400/5 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left column ── */}
          <div>
            {/* Status badge */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={0}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-500/30 bg-primary-500/5 text-sm text-primary-500 dark:text-primary-400 font-mono mb-6"
            >
              <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
              $ status --available
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeUp} initial="hidden" animate="show" custom={1}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight"
            >
              <span className="text-gray-800 dark:text-gray-100">Hey, I'm</span>
              <br />
              <span className="gradient-text neon-glow">
                {personalInfo.name.split(" ")[1]}
              </span>{" "}
              <span className="gradient-text neon-glow">
                {personalInfo.name.split(" ")[2]}
              </span>
            </motion.h1>

            {/* Typing */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={2}
              className="text-lg sm:text-xl font-semibold text-gray-500 dark:text-gray-400 mb-5 font-mono h-8"
            >
              <span className="text-primary-500">&gt; </span>
              <TypeAnimation
                sequence={[
                  "AI & ML Engineer 🤖", 2000,
                  "Full Stack Developer 💻", 2000,
                  "Problem Solver 🧩", 2000,
                  "Patent Author 📜", 2000,
                ]}
                wrapper="span"
                speed={55}
                repeat={Infinity}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={fadeUp} initial="hidden" animate="show" custom={3}
              className="text-gray-500 dark:text-gray-400 max-w-lg mb-8 leading-relaxed"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={4}
              className="flex flex-wrap gap-3 mb-8"
            >
              <a href={personalInfo.resumeUrl} download className="btn-primary">
                <FiDownload size={15} /> Resume
              </a>
              <button
                onClick={() => scrollTo("projects")}
                className="btn-outline hover:bg-primary-500 hover:text-white"
              >
                <FiEye size={15} /> Projects
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="btn-outline hover:bg-primary-500 hover:text-white"
              >
                <FiMessageCircle size={15} /> Contact
              </button>
            </motion.div>

            {/* Socials */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" custom={5}
              className="flex gap-3"
            >
              {[
                { href: personalInfo.github,              icon: <FiGithub size={19} />,   label: "GitHub" },
                { href: personalInfo.linkedin,            icon: <FiLinkedin size={19} />, label: "LinkedIn" },
                { href: `mailto:${personalInfo.email}`,  icon: <FiMail size={19} />,     label: "Email" },
              ].map(({ href, icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={label}
                  className="p-3 rounded-xl border border-gray-200 dark:border-primary-500/20 bg-white/60 dark:bg-primary-500/5 text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-500/40 transition-all"
                >
                  {icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* ── Right column – terminal + floating card ── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="hidden lg:block"
          >
            {/* Terminal card */}
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary-500/30 to-accent-500/10 blur-lg" />

              <div className="relative glass-card overflow-hidden glow-border">
                {/* Terminal title bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-primary-500/10 bg-[#071a0e]/50">
                  <span className="w-3 h-3 rounded-full bg-red-500/70" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <span className="w-3 h-3 rounded-full bg-primary-500/70" />
                  <span className="ml-3 font-mono text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1.5">
                    <FiTerminal size={11} /> portfolio.js
                  </span>
                </div>

                {/* Code content */}
                <div className="p-6 font-mono text-sm space-y-2 bg-[#030b06]/40">
                  <p className="text-gray-500">// Nevuri Gayathri Reddy</p>
                  <p className="text-gray-500 mb-3">// BVRIT Hyderabad · 2023–2027</p>
                  {codeLines.map((line, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.15 }}
                      className={line.color}
                    >
                      {line.code}
                    </motion.p>
                  ))}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.6 }}
                    className="text-primary-400 mt-3 flex items-center gap-1"
                  >
                    <span>&gt;</span>
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >█</motion.span>
                  </motion.p>
                </div>
              </div>

              {/* Floating stats bubbles */}
              {stats.map((stat, i) => {
                const positions = [
                  "absolute -top-5 -right-5",
                  "absolute top-1/3 -right-8",
                  "absolute -bottom-5 right-12",
                  "absolute bottom-12 -left-8",
                ];
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2 + i * 0.15, type: "spring" }}
                    className={`${positions[i]} glass-card glow-border px-3 py-2 text-center min-w-[72px]`}
                  >
                    <div className="text-lg font-extrabold gradient-text leading-none">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-[10px] text-gray-400 mt-0.5">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Mobile stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="lg:hidden grid grid-cols-4 gap-3 mt-10"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-3 text-center glow-border">
              <div className="text-xl font-extrabold gradient-text">{stat.value}{stat.suffix}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[10px] font-mono text-gray-400">scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}
          className="w-5 h-8 border border-primary-500/40 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-primary-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
