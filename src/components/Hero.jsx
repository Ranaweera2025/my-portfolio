
import { motion } from "framer-motion";
import profilePhoto from "../assets/profile-photo.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="portfolio-section relative min-h-screen flex items-center px-6 pt-24"
    >
      <div
        aria-hidden="true"
        className="hero-orb pointer-events-none absolute right-[8%] top-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="section-eyebrow mb-4">
            HELLO, I'M
          </p>

          <h1 className="section-title text-5xl md:text-7xl font-bold text-white leading-tight">
            Kavishka
            <span className="accent-text"> Ranaweera.</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-300 mt-5">
            Software Engineering Undergraduate
          </h2>

          <p className="text-slate-400 mt-6 leading-8 max-w-xl">
            Passionate about building modern web applications,
            developing backend systems, and solving real-world
            problems through technology.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#projects"
              className="primary-button px-6 py-3 rounded-xl text-white font-semibold"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="secondary-button px-6 py-3 border border-white/20 rounded-xl text-white"
            >
              Contact Me
            </a>
          </div>

          
<div className="flex gap-5 mt-8">
  <a
    href="https://github.com/Ranaweera2025"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
    className="text-slate-400 hover:text-blue-300 transition"
  >
    GitHub
  </a>

  <a
    href="https://www.linkedin.com/in/kavishka-ranaweera-291846401/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
    className="text-slate-400 hover:text-blue-300 transition"
  >
    LinkedIn
  </a>
</div>

        </motion.div>

        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <div className="relative rounded-[2rem] p-px bg-gradient-to-br from-blue-400/80 via-cyan-400/20 to-transparent shadow-2xl shadow-blue-950/50">
            <div className="hero-orb absolute -inset-5 rounded-[2.5rem] bg-blue-500/15 blur-2xl" />
            <img
              src={profilePhoto}
              alt="Kavishka Ranaweera"
              className="hero-photo relative w-72 h-[22.5rem] md:w-96 md:h-[30rem] rounded-[2rem] object-cover object-top"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
