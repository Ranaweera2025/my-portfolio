
import { useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

function ThemeToggle({ isLightTheme, onToggleTheme }) {
  return (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-pressed={isLightTheme}
      aria-label={`Switch to ${isLightTheme ? "dark" : "light"} mode`}
      title={`Switch to ${isLightTheme ? "dark" : "light"} mode`}
      className="theme-toggle rounded-xl border border-white/20 p-2 text-slate-300 transition hover:bg-white/5 hover:text-white"
    >
      {isLightTheme ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

export default function Navbar({ isLightTheme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuToggleRef = useRef(null);

  const navigateFromMobileMenu = (event, href) => {
    const target = document.getElementById(href.slice(1));
    if (!target) return;

    event.preventDefault();
    window.history.pushState(null, "", href);
    menuToggleRef.current?.focus({ preventScroll: true });
    setIsOpen(false);
    window.setTimeout(() => {
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }, 250);
  };

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <a href="#home" className="text-2xl font-bold text-white tracking-tight">
          KR<span className="accent-text">.</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link text-slate-400 hover:text-white transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle
            isLightTheme={isLightTheme}
            onToggleTheme={onToggleTheme}
          />
          <a
            href={`${import.meta.env.BASE_URL}KavishkaRanaweera-CV.pdf`}
            target="_blank"
            rel="noreferrer"
            className="secondary-button px-5 py-2 border border-white/20 rounded-xl text-white font-medium"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="primary-button px-5 py-2 rounded-xl text-white font-medium"
          >
            Let's Talk
          </a>
        </div>

        <button
          ref={menuToggleRef}
          className="lg:hidden text-white p-2 rounded-lg hover:bg-white/5 transition"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="mobile-navigation-panel lg:hidden bg-slate-950 px-6 pb-5 flex flex-col gap-4 overflow-hidden border-t border-white/[0.06]"
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) => navigateFromMobileMenu(event, link.href)}
              className="text-slate-300 hover:text-blue-300 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-3 pt-2">
            <ThemeToggle
              isLightTheme={isLightTheme}
              onToggleTheme={onToggleTheme}
            />
            <a
              href={`${import.meta.env.BASE_URL}KavishkaRanaweera-CV.pdf`}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
              className="secondary-button px-5 py-2 border border-white/20 rounded-xl text-white font-medium"
            >
              Resume
            </a>
            <a
              href="https://www.linkedin.com/in/kavishka-ranaweera-291846401/"
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsOpen(false)}
              className="secondary-button px-5 py-2 border border-white/20 rounded-xl text-white font-medium"
            >
              LinkedIn
            </a>
            <a
              href="#contact"
              onClick={(event) => navigateFromMobileMenu(event, "#contact")}
              className="primary-button px-5 py-2 rounded-xl text-white font-medium"
            >
              Let's Talk
            </a>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </nav>
  );
}
