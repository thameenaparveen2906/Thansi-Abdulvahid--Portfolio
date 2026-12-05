import { profile, stats, flow } from "../data";
import { useTypewriter, useInView, useCountUp } from "../hooks";

function Stat({ value, suffix, label, active }) {
  const n = useCountUp(value, active);
  return (
    <div className="stat">
      <b>{n}{suffix}</b>
      <span>{label}</span>
    </div>
  );
}

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const [ref, seen] = useInView({ threshold: 0.4 });
  return (
    <>
      <header className="hero" id="top">
        <div>
          <p className="k"><span className="pulse" /> {profile.location}</p>
          <h1>Thansi<br /><span>Abdulvahid</span></h1>
          <p className="typed" aria-live="off">I'm a <em>{role}</em><i className="caret" /></p>
          <p className="lead">{profile.lead}</p>
          <div className="btns">
            <a className="btn p" href="#work">View projects →</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </div>
        <div className="pic">
          <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Portrait of Thansi Abdulvahid" />

        </div>
      </header>
      <div ref={ref} className="stats">
        {stats.map((s) => <Stat key={s.label} {...s} active={seen} />)}
      </div>
      <ol className="flow">
        {flow.map((f, i) => (
          <li key={f.t} style={{ "--i": i }}>
            <b>{f.t}</b><small>{f.d}</small>
          </li>
        ))}
      </ol>
    </>
  );
}
