import { useEffect, useRef, useState } from "react";
import { profile, languages } from "../data/profile";
export default function Navbar({ locale, setLocale, t }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const links = [["about", t.nav.about], ["work", t.nav.work], ["contact", t.nav.contact]];
  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape" && open) { setOpen(false); menuButton.current?.focus(); }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return <header className="site-header">
    <nav className="wrap navigation" aria-label={t.nav.label}>
      <a className="brand" href="#home" aria-label={`${t.name} — ${t.nav.home}`} onClick={() => setOpen(false)}>BA<span>.</span></a>
      <div className="desktop-links">{links.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
      <a className="nav-github" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      <div className="language-switch" role="group" aria-label={t.nav.language}>
        {languages.map(({code, label}) => <button key={code} type="button" lang={code} aria-label={label} aria-pressed={locale === code} onClick={() => setLocale(code)}>{code.toUpperCase()}</button>)}
      </div>
      <button className="menu-toggle" type="button" ref={menuButton} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.nav.close : t.nav.menu} onClick={() => setOpen(!open)}><span className={open ? "menu-lines is-open" : "menu-lines"}><i /><i /></span></button>
    </nav>
    {open && <nav id="mobile-menu" className="mobile-menu wrap" aria-label={t.nav.label}>
      {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}<span aria-hidden="true">↗</span></a>)}
    </nav>}
  </header>;
}
