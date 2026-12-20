
import { motion } from "framer-motion";
import {
  ExternalLink,
  Zap,
  ShoppingBag,
  Code2,
  Server,
  CarFront,
  Building2,
} from "lucide-react";
import chargeSyncImage from "../assets/charge-sync-dashboard.png";
import iComputersImage from "../assets/i-computers-storefront.png";
import driveOnImage from "../assets/driveon-preview.svg";
import housePriceImage from "../assets/house-price-prediction.svg";

const projects = [
  {
    title: "ChargeSync Platform",
    category: "EV Charging Management System",
    description:
      "An EV charging platform featuring vehicle and charger compatibility, charging session management, payment processing, invoicing, and loyalty features.",
    contribution:
      "Developed backend features using C# and ASP.NET Core, including compatibility algorithms, charging sessions, payment integration, and support ticket functionality.",
    technologies: [
      "C#",
      "ASP.NET Core",
      "Flutter",
      "REST API",
      "MongoDB",
    ],
    image: chargeSyncImage,
    badge: "C#",
    icon: Zap,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Naviya2/ChargeSync-Platform",
      },
    ],
  },
  {
    title: "i-Computers",
    category: "Computer Accessories E-commerce",
    description:
      "A full-stack e-commerce web application designed for browsing and managing computer accessories, with an administration dashboard.",
    contribution:
      "Worked on the React frontend and backend integration, including product management and administrative functionality.",
    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    image: iComputersImage,
    badge: "React.js",
    icon: ShoppingBag,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    links: [
      {
        label: "Frontend",
        url: "https://github.com/Ranaweera2025/i-computers-frontend",
        icon: Code2,
      },
      {
        label: "Backend",
        url: "https://github.com/Ranaweera2025/i-computers-backend",
        icon: Server,
      },
    ],
  },
  {
    title: "DriveOn",
    category: "Driving Lesson & Learning Mobile App",
    description:
      "A mobile app for booking driving sessions, exploring instructors and vehicles, managing payments, and learning through quizzes with progress tracking.",
    contribution:
      "Contributed to the vehicle management and user management modules.",
    technologies: [
      "React Native",
      "Expo",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT",
    ],
    image: driveOnImage,
    badge: "React Native",
    icon: CarFront,
    color: "text-green-400",
    bg: "bg-green-500/10",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/Ranaweera2025/driveon",
      },
    ],
  },
  {
    title: "House Price Prediction",
    category: "Machine Learning | Regression",
    description:
      "A regression-based machine learning project to predict California house prices using the California Housing Dataset.",
    contribution:
      "Trained and compared Linear Regression and Gradient Boosting models, evaluating performance with MSE, RMSE, and R² metrics.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Jupyter",
    ],
    image: housePriceImage,
    badge: "Python",
    icon: Building2,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    links: [
      {
        label: "Source",
        url: "https://github.com/Ranaweera2025/California-House-Price-Prediction",
      },
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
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
            MY RECENT WORK
          </p>

          <h2 className="section-title text-4xl md:text-5xl font-bold mt-3">
            Featured <span className="accent-text">Projects</span>
          </h2>

          <div className="accent-rule w-20 h-1 mt-5 rounded-full"></div>

          <p className="text-slate-400 mt-6 max-w-2xl leading-7">
            Here are some of the projects I've worked on,
            showcasing my development skills and practical
            software engineering experience.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="surface-card group flex flex-col overflow-hidden rounded-[1.4rem]"
              >
                <div className="project-media">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="project-media-fade" aria-hidden="true" />
                  <span className="project-tech-pill">
                    <Icon size={14} aria-hidden="true" />
                    {project.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="mb-3 text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-blue-300">
                    {project.title}
                  </h3>

                  <p className="mb-6 leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                    {project.links.map((link) => {
                      const LinkIcon = link.icon || Code2;

                      return (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${link.label} for ${project.title}`}
                          className="project-source"
                        >
                          <span className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-slate-400 group-hover:text-slate-200">
                            <LinkIcon size={15} />
                            {link.label}
                          </span>
                          <span className="project-source-arrow">
                            <ExternalLink size={17} />
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
