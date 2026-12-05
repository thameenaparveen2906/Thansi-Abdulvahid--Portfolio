import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import { useScrollProgress } from "./hooks";

const initialTheme = () => {
  try { const t = localStorage.getItem("theme"); if (t) return t; } catch {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const progress = useScrollProgress();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);
  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="wrap">
        <Nav theme={theme} toggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
        <main>
          <Hero />
          <Projects />
          <Experience />
          <Skills />
          <Education />
        </main>
        <Contact />
      </div>
      <button className={`totop ${progress > 0.15 ? "show" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">↑</button>
    </>
  );
}
