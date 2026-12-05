import { education, beyond } from "../data";
import Reveal from "./Reveal";

const List = ({ items }) => items.map((e) => (<div key={e.t}><h3>{e.t}</h3><p>{e.s}</p></div>));

export default function Education() {
  return (
    <section className="two edu">
      <Reveal><p className="k">Education</p><h2>Study</h2><List items={education} /></Reveal>
      <Reveal delay={120}><p className="k">Training & languages</p><h2>Beyond</h2><List items={beyond} /></Reveal>
    </section>
  );
}
