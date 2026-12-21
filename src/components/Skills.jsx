
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Server,
  Database,
  Smartphone,
  Wrench,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["C#", "Java", "JavaScript", "Python"],
  },
  {
    title: "Frontend Development",
    icon: Globe,
    skills: ["React.js", "React Router", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    skills: ["React Native", "Expo", "Flutter"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      "ASP.NET Core",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "bcryptjs",
      "Supabase",
      "Java Servlets",
      "JSP",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "MongoDB Atlas", "MySQL"],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Multer", "NumPy", "Pandas", "Scikit-learn"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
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
            WHAT I WORK WITH
          </p>

          <h2 className="section-title text-4xl md:text-5xl font-bold mt-3">
            Technical <span className="accent-text">Skills</span>
          </h2>

          <div className="accent-rule w-20 h-1 mt-5 rounded-full"></div>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="surface-card rounded-2xl p-7"
              >
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-5">
                  <Icon className="text-blue-500" size={26} />
                </div>

                <h3 className="text-xl font-semibold mb-5">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-white/[0.04] border border-white/10 rounded-lg text-slate-300 text-sm hover:bg-blue-500/10 hover:border-blue-500/40 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
