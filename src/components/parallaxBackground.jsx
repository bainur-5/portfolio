import { useReducedMotion } from "../hooks/useReducedMotion";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
const layers = [
  { image: "sky", className: "sky" },
  { image: "mountain-3", className: "mountain-far" },
  { image: "planets", className: "planets" },
  { image: "mountain-2", className: "mountain-mid" },
  { image: "mountain-1", className: "mountain-near" },
];
export default function ParallaxBackground({ target }) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 35 });
  const far = useTransform(progress, [0, 1], ["0%", "25%"]);
  const planets = useTransform(progress, [0, 1], ["0%", "-12%"]);
  const mid = useTransform(progress, [0, 1], ["0%", "12%"]);
  return <div className="parallax-background" aria-hidden="true">
    {layers.map(layer => <motion.div key={layer.image} className={`parallax-layer ${layer.className}`} style={{
      backgroundImage: `url(/assets/optimized/${layer.image}.webp)`,
      y: reduced ? 0 : layer.image === "mountain-3" ? far : layer.image === "mountain-2" ? mid : 0,
      x: reduced ? 0 : layer.image === "planets" ? planets : 0,
    }} />)}
  </div>;
}
