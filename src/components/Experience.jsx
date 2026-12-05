import { useState } from "react";
import { jobs } from "../data";
import Reveal from "./Reveal";

export default function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <section id="experience">
      <Reveal><p className="k">Career</p><h2>Experience</h2></Reveal>
      <div className="timeline">
        {jobs.map((j, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={j.title + j.when} className={`job ${isOpen ? "open" : ""}`} delay={i * 80}>
              <p className="when">{j.when}{j.current && <span className="now">Now</span>}</p>
              <div>
                <button className="job-head" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span><h3>{j.title}</h3><span className="org">{j.org}</span></span>
                  <span className="plus">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="job-body" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div>
                    <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    {j.note && <p className="note"><b>{j.note.title}</b> {j.note.text}</p>}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
