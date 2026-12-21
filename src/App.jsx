
import { useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [isLightTheme, setIsLightTheme] = useState(
    () => window.localStorage.getItem("portfolio-theme") === "light",
  );
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className={`min-h-screen overflow-hidden${isLightTheme ? " theme-light" : ""}`}>
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-[60] h-1 origin-left bg-blue-500"
          style={{ scaleX: scrollProgress }}
        />
        <Navbar
          isLightTheme={isLightTheme}
          onToggleTheme={() => {
            const nextTheme = isLightTheme ? "dark" : "light";
            window.localStorage.setItem("portfolio-theme", nextTheme);
            setIsLightTheme(nextTheme === "light");
          }}
        />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
