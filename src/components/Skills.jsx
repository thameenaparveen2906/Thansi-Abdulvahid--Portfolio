import { useState } from "react";
import { skills } from "../data";
import Reveal from "./Reveal";

export default function Skills() {
  const groups = Object.keys(skills);
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");
  const match = (s) => s.toLowerCase().includes(q.trim().toLowerCase());
  const visible = groups.filter((g) => filter === "All" || filter === g);
  return (
    <section id="skills">
      <Reveal><p className="k">Toolkit</p><h2>Skills</h2></Reveal>
      <div className="skill-tools">
        <div className="pills" role="tablist" aria-label="Skill category">
          {["All", ...groups].map((g) => (
            <button key={g} className={`pill ${filter === g ? "on" : ""}`} onClick={() => setFilter(g)}>{g}</button>
          ))}
        </div>
        <input className="search" type="search" placeholder="Search a skill, e.g. Selenium" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search skills" />
      </div>
      <div className="skills">
        {visible.map((g) => {
          const items = skills[g];
          const hit = items.filter(match).length;
          return (
            <div key={g} className={`skill ${q && !hit ? "dim" : ""}`}>
              <h3>{g} <small>{items.length}</small></h3>
              <ul className="tags">
                {items.map((s) => <li key={s} className={q && match(s) ? "hit" : q ? "miss" : ""}>{s}</li>)}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
