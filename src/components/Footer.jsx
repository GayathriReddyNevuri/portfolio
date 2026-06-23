// src/components/Footer.jsx
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiTerminal } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

const navLinks = [
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Projects",     href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education",    href: "#education" },
  { label: "Contact",      href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative border-t border-gray-200/40 dark:border-primary-500/10 bg-gray-50/60 dark:bg-[#030b06]">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">

          {/* Brand */}
          <div>
            <div className="font-mono text-xl font-bold flex items-center gap-1.5 mb-3">
              <FiTerminal className="text-primary-500" size={18} />
              <span className="gradient-text">gayathri.dev</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              AI & ML Student · Full Stack Developer · Problem Solver
            </p>
            <p className="font-mono text-[10px] text-primary-500/60 mt-2">
              &gt; building the future, one commit at a time
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 font-mono">
              <span className="text-primary-500">~/</span> navigation
            </h4>
            <ul className="space-y-1.5 grid grid-cols-2 gap-x-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-xs text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors font-mono"
                  >
                    › {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 font-mono">
              <span className="text-primary-500">~/</span> connect
            </h4>
            <div className="flex gap-2 mb-3">
              {[
                { href: personalInfo.github,             icon: <FiGithub size={16} />,   label: "GitHub" },
                { href: personalInfo.linkedin,           icon: <FiLinkedin size={16} />, label: "LinkedIn" },
                { href: `mailto:${personalInfo.email}`,  icon: <FiMail size={16} />,     label: "Email" },
              ].map(({ href, icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  aria-label={label}
                  className="p-2.5 rounded-xl border border-gray-200 dark:border-primary-500/20 bg-white/50 dark:bg-primary-500/5 text-gray-500 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-500/30 transition-all"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
            <p className="text-[11px] text-gray-400 dark:text-gray-500">{personalInfo.email}</p>
          </div>
        </div>

        <div className="border-t border-gray-200/40 dark:border-primary-500/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-gray-400 dark:text-gray-500 font-mono">
            © {new Date().getFullYear()} {personalInfo.name}
          </p>
          <p className="text-[11px] text-gray-400 dark:text-gray-500 flex items-center gap-1">
            Built with <FiHeart size={10} className="text-primary-500 fill-primary-500" /> React · Tailwind · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
