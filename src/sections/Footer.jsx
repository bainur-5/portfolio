import { credits } from "../data/profile";
export default function Footer({ t }) {
  return <footer className="wrap site-footer">
    <div className="footer-main"><p>© {new Date().getFullYear()} {t.name}<span>{t.footer.rights}</span></p><a href="#home">{t.footer.top} ↑</a></div>
    <div className="credits">
      <a href={credits.template} target="_blank" rel="noopener noreferrer">{t.footer.template}: Ali Sanati</a>
      <p>{t.footer.model}: <a href={credits.model} target="_blank" rel="noopener noreferrer">Tenhun Falling Spaceman · wallmasterr</a> · <a href={credits.license} target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · {t.footer.adapted}</p>
    </div>
  </footer>;
}
