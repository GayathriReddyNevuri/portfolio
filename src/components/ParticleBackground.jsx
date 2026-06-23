// src/components/ParticleBackground.jsx
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticleBackground({ isDark }) {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" }, resize: true },
          modes: { repulse: { distance: 80, duration: 0.4 } },
        },
        particles: {
          color: { value: isDark ? "#22c55e" : "#16a34a" },
          links: {
            color: isDark ? "#22c55e" : "#16a34a",
            distance: 130,
            enable: true,
            opacity: isDark ? 0.15 : 0.1,
            width: 1,
          },
          move: { enable: true, speed: 0.8, outModes: { default: "bounce" } },
          number: { value: 55, density: { enable: true, area: 900 } },
          opacity: { value: isDark ? 0.25 : 0.15 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 2.5 } },
        },
        detectRetina: true,
      }}
    />
  );
}
