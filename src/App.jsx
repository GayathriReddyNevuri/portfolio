// src/App.jsx
import { Suspense, lazy } from "react";
import { BrowserRouter } from "react-router-dom";
import { useTheme } from "./hooks/useTheme";
import { useScrollProgress } from "./hooks/useScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Activities from "./components/Activities";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ParticleBackground from "./components/ParticleBackground";

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const scrollProgress = useScrollProgress();

  return (
    <BrowserRouter>
      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={scrollProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* Particle background */}
      <ParticleBackground isDark={isDark} />

      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Education />
        <Activities />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </BrowserRouter>
  );
}
