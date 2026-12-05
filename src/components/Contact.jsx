import { useState } from "react";
import { profile } from "../data";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <footer id="contact">
      <Reveal>
        <p className="k">Contact</p>
        <h2>Let’s talk about your next problem to solve.</h2>
        <div className="contact">
          <div>
            <span>Email</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <button className="copy" onClick={copy}>{copied ? "Copied ✓" : "Copy"}</button>
          </div>
          <div><span>Phone</span><a href={profile.phoneHref}>{profile.phone}</a></div>
          <div><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">in/thansiabdulvahid</a></div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Thansi Abdulvahid</p>
        <a className="signature" href="https://thameena-parveen-personal-portfolio.vercel.app/" target="_blank" rel="noreferrer">Done by Thameena Parveen</a>
      </Reveal>
    </footer>
  );
}
