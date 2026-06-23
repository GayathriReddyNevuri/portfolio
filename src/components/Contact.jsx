// src/components/Contact.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiSend, FiCheckCircle } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

const contactItems = [
  { icon: <FiMail size={18} />,     label: "Email",    value: "gayathrinevuri545@gmail.com", href: `mailto:${personalInfo.email}`,  color: "from-emerald-600 to-green-400" },
  { icon: <FiPhone size={18} />,    label: "Phone",    value: "+91 6302505764",               href: `tel:${personalInfo.phone}`,     color: "from-teal-600 to-emerald-400" },
  { icon: <FiGithub size={18} />,   label: "GitHub",   value: "GayathriReddyNevuri",          href: personalInfo.github,             color: "from-green-700 to-emerald-500" },
  { icon: <FiLinkedin size={18} />, label: "LinkedIn", value: "n-gayathri-reddy-79054a293",   href: personalInfo.linkedin,           color: "from-teal-500 to-green-400" },
];

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [sent, setSent]     = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setSent(true); setLoading(false); setForm({ name: "", email: "", message: "" }); }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-title"
        >
          Get In Touch
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="section-subtitle"
        >
          Have a project or just want to say hello? My inbox is always open.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left – info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-2">
              I'm currently open to internships, collaborations, and interesting projects.
              Whether you have a question or just want to connect — let's talk!
            </p>

            {contactItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ x: 6 }}
                className="flex items-center gap-4 glass-card p-4 glow-border group"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <div>
                  <div className="text-[10px] font-mono text-gray-400 dark:text-gray-500">{item.label}</div>
                  <div className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.value}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Right – form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 glow-border"
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center h-full gap-4 py-12 text-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <FiCheckCircle size={52} className="text-primary-500" />
                </motion.div>
                <h3 className="text-xl font-bold gradient-text">Message Sent!</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Thanks for reaching out — I'll get back to you soon!
                </p>
                <button onClick={() => setSent(false)} className="btn-outline text-sm px-4 py-2 hover:bg-primary-500 hover:text-white">
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: "name",  label: "Your Name",      type: "text",  placeholder: "Jane Doe" },
                  { id: "email", label: "Email Address",   type: "email", placeholder: "jane@example.com" },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 font-mono">
                      <span className="text-primary-500">$ </span>{f.label}
                    </label>
                    <input
                      id={f.id} type={f.type}
                      value={form[f.id]}
                      onChange={(e) => setForm((p) => ({ ...p, [f.id]: e.target.value }))}
                      placeholder={f.placeholder}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-primary-500/20 bg-white/60 dark:bg-[#071a0e]/60 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition text-sm placeholder-gray-400 dark:placeholder-gray-600"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 font-mono">
                    <span className="text-primary-500">$ </span>Message
                  </label>
                  <textarea
                    id="message" rows={5}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Your message here..."
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-primary-500/20 bg-white/60 dark:bg-[#071a0e]/60 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition text-sm placeholder-gray-400 dark:placeholder-gray-600 resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary justify-center disabled:opacity-60"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <><FiSend size={15} /> Send Message</>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
