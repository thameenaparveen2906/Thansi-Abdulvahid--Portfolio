import { live, more } from "../data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="work">
      <Reveal><p className="k">Selected work</p><h2>Live projects</h2></Reveal>
      <div className="two">
        {live.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <a className="proj" href={p.url} target="_blank" rel="noopener noreferrer">
              <div className="cover">{p.name}<small>{p.host}</small><span className="arrow">↗</span></div>
              <div className="body">
                <p>{p.desc}</p>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="go">Visit site ↗</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="more">
        {more.map((m, i) => (
          <Reveal key={m.name} delay={i * 100} className="more-item">
            <span className="ico">{m.icon}</span>
            <h3>{m.name}</h3>
            <p>{m.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
