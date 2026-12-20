
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Code2 } from "lucide-react";

export default function Education() {
  return (
    <section
      id="education"
      className="portfolio-section text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-eyebrow">
            MY ACADEMIC BACKGROUND
          </p>

          <h2 className="section-title text-4xl md:text-5xl font-bold mt-3">
            My <span className="accent-text">Education</span>
          </h2>

          <div className="accent-rule w-20 h-1 mt-5 rounded-full"></div>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="surface-card max-w-3xl rounded-2xl p-8 md:p-10"
        >
          <div className="flex flex-col sm:flex-row gap-6">

            {/* Icon */}
            <div className="w-16 h-16 shrink-0 bg-blue-500/10 rounded-xl flex items-center justify-center">
              <GraduationCap size={34} className="text-blue-500" />
            </div>

            {/* Details */}
            <div className="flex-1">

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-semibold">
                  CURRENTLY STUDYING
                </span>
              </div>

              <h3 className="text-2xl font-bold mb-3">
                BSc (Hons) in Information Technology
              </h3>

              <p className="text-blue-400 font-medium mb-5">
                Specialization in Software Engineering
              </p>

              <p className="text-slate-400 mb-6">
                Sri Lanka Institute of Information Technology (SLIIT)
              </p>

              <div className="border-t border-white/10 pt-5 space-y-4">

                <div className="flex items-center gap-3 text-gray-300">
                  <BookOpen size={19} className="text-blue-500" />
                  <span className="text-sm">
                    Undergraduate
                  </span>
                </div>

                <div className="flex items-center gap-3 text-gray-300">
                  <Code2 size={19} className="text-blue-500" />
                  <span className="text-sm">
                    Software Engineering
                  </span>
                </div>

              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
