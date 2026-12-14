import { Html, useProgress } from "@react-three/drei";
export default function Loader({ label }) {
  const { progress } = useProgress();
  return <Html center><span className="scene-loader" role="status">{label} · {Math.round(progress)}%</span></Html>;
}
