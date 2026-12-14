import { useReducedMotion } from "../hooks/useReducedMotion";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import ParallaxBackground from "../components/parallaxBackground";
import SceneBoundary from "../components/SceneBoundary";
import Arrow from "../components/Arrow";
const AstronautScene = lazy(() => import("../components/AstronautScene"));

export default function Hero({ t }) {
  const section = useRef(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    // Let the name and primary actions paint before requesting the 3D bundle.
    const timer = setTimeout(() => setReady(true), 180);
    let intersecting = true;
    const sync = () => setActive(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersecting = entry.isIntersecting; sync(); });
    observer.observe(section.current);
    document.addEventListener("visibilitychange", sync);
    return () => { clearTimeout(timer); observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);
  return <section id="home" className="hero" ref={section}>
    <ParallaxBackground target={section} />
    <div className="hero-shade" aria-hidden="true" />
    <div className="wrap hero-content">
      <motion.div className="hero-copy" initial={false} animate={{ opacity: 1 }}>
        <p className="availability"><span className="status-dot" />{t.hero.availability}</p>
        <p className="hero-role">{t.role}</p>
        <h1>{t.firstName}<br /><span>{t.lastName}</span><span className="name-dot" aria-hidden="true">.</span></h1>
        <p className="hero-intro">{t.hero.intro}</p>
        <div className="hero-actions">
          <a className="button button-light" href="#work">{t.hero.cta}<Arrow /></a>
          <a className="text-link" href="#contact">{t.hero.contact}<Arrow diagonal /></a>
        </div>
        <p className="hero-location">{t.hero.location}</p>
      </motion.div>
    </div>
    <div className="astronaut-viewport" role="img" aria-label={t.hero.scene}>
      <SceneBoundary>
        {ready && <Suspense fallback={null}><AstronautScene active={active} reducedMotion={!!reducedMotion} loadingLabel={t.hero.loading} /></Suspense>}
      </SceneBoundary>
    </div>
    <div className="wrap hero-bottom"><a href="#about"><span aria-hidden="true">↓</span>{t.hero.scroll}</a><span className="orbit-caption">{t.hero.orbit}</span></div>
  </section>;
}
