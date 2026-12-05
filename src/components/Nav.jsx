import { useState } from "react";
import { useActiveSection } from "../hooks";

const links = [["work", "Projects"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]];

export default function Nav({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(["top", ...links.map((l) => l[0])]);
  return (
    <nav className="nav">
      <a className="brand" href="#top" onClick={() => setOpen(false)}>
        <span className="logo">TA</span> Thansi Abdulvahid
      </a>
      <div className={`links ${open ? "open" : ""}`}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "on" : ""} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>
      <div className="nav-actions">
        <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title="Toggle theme">
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <button className="icon-btn menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}
