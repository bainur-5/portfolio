import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import SectionHeading from "../components/SectionHeading";
import Arrow from "../components/Arrow";
import Reveal from "../components/Reveal";
export default function Contact({ t }) {
  const [status, setStatus] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    clearTimeout(timer.current);
    try { await navigator.clipboard.writeText(profile.email); setStatus("copied"); }
    catch { setStatus("copyFailed"); }
    timer.current = setTimeout(() => setStatus(""), 5000);
  }
  return <section id="contact" className="wrap page-section contact-section">
    <Reveal className="contact-panel">
      <div className="contact-orbits" aria-hidden="true"><i /><i /></div>
      <SectionHeading {...t.contact} />
      <div className="email-row">
        <a className="email-address" aria-label={`${t.contact.emailLabel}: ${profile.email}`} href={`mailto:${profile.email}`}>{profile.email}<Arrow diagonal /></a>
        <button className="copy-button" type="button" aria-label={t.contact.copy} onClick={copyEmail}>
          {status === "copied" ? <span aria-hidden="true">✓</span> : <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" /><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" stroke="currentColor" strokeWidth="1.5" /></svg>}
        </button>
      </div>
      <p className="copy-status" role="status" aria-live="polite">{status ? t.contact[status] : " "}</p>
      <div className="contact-actions">
        <a className="button button-light" href={`mailto:${profile.email}`}>{t.contact.write}<Arrow diagonal /></a>
        <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">{t.contact.github}<Arrow diagonal /></a>
      </div>
      <p className="contact-note">{t.contact.note}</p>
      <p className="contact-location"><span className="status-dot" />{t.contact.location}</p>
    </Reveal>
  </section>;
}
