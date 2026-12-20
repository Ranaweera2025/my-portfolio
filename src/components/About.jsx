
import { motion } from "framer-motion";
import { GraduationCap, Code2, Laptop } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="portfolio-section text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-eyebrow">
            GET TO KNOW ME
          </p>

          <h2 className="section-title text-4xl md:text-5xl font-bold mt-3">
            About <span className="accent-text">Me</span>
          </h2>

          <div className="accent-rule w-20 h-1 mt-5 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* About Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-semibold mb-6">
              Passionate Software Engineering Undergraduate
            </h3>

            <p className="text-slate-400 leading-8 mb-5">
              I am a Software Engineering Undergraduate at SLIIT,
              currently pursuing my degree with a CGPA of 3.44. I am
              continuously expanding my knowledge through academic studies,
              practical projects, and self-learning.
            </p>

            <p className="text-slate-400 leading-8 mb-5">
              My interests lie in software development, AI technologies, and
              cloud computing, where I enjoy exploring innovative solutions
              and transforming ideas into impactful applications.
            </p>

            <p className="text-slate-400 leading-8">
              I believe in writing clean, maintainable code and building
              software that makes a real difference in people's everyday
              lives.
            </p>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid gap-5"
          >
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              className="surface-card p-6 rounded-2xl"
            >
              <GraduationCap className="text-blue-500 mb-4" size={32} />
              <h4 className="text-xl font-semibold mb-2">
                Education
              </h4>
              <p className="text-slate-400">
                Software Engineering Undergraduate
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              className="surface-card p-6 rounded-2xl"
            >
              <Code2 className="text-blue-500 mb-4" size={32} />
              <h4 className="text-xl font-semibold mb-2">
                Development
              </h4>
              <p className="text-slate-400">
                Frontend & Backend Development
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              className="surface-card p-6 rounded-2xl"
            >
              <Laptop className="text-blue-500 mb-4" size={32} />
              <h4 className="text-xl font-semibold mb-2">
                Interests
              </h4>
              <p className="text-slate-400">
                Web Applications, APIs & Problem Solving
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
