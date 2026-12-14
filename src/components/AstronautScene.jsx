import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import { Suspense } from "react";
import { Astronaut } from "./Astronaut";
import Loader from "./Loader";

export default function AstronautScene({ active, reducedMotion, loadingLabel }) {
  const mobile = useMediaQuery({ maxWidth: 767 });
  const animated = active && !reducedMotion;
  return <Canvas
    dpr={[1, mobile ? 1.25 : 1.5]}
    frameloop={!active ? "never" : reducedMotion ? "demand" : "always"}
    gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
    camera={{ position: [0, 1, 3], fov: 65 }}
    fallback={null}
  >
    <Suspense fallback={<Loader label={loadingLabel} />}>
      <Float enabled={animated} speed={1.5} rotationIntensity={0.35} floatIntensity={0.5}>
        <Astronaut animated={animated} scale={mobile ? 0.16 : 0.18} position={mobile ? [0, -0.7, 0] : [0.25, -0.4, 0]} />
      </Float>
      {animated && <Rig />}
    </Suspense>
  </Canvas>;
}
function Rig() {
  useFrame((state, delta) => {
    easing.damp3(state.camera.position, [state.pointer.x / 10, 1 + state.pointer.y / 10, 3], 0.5, delta);
  });
  return null;
}
