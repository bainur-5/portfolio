import { useReducedMotion } from "./hooks/useReducedMotion";
import { MotionConfig } from "motion/react";
import { useLocale } from "./hooks/useLocale";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  const { locale, setLocale, t } = useLocale();
  const reducedMotion = useReducedMotion();
  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>
      <a className="skip-link" href="#main">{t.nav.skip}</a>
      <Navbar locale={locale} setLocale={setLocale} t={t} />
      <main id="main" tabIndex={-1}>
        <Hero t={t} />
        <About t={t} />
        <Projects locale={locale} t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </MotionConfig>
  );
}
