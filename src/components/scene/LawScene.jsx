import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Bounds,
  Center,
  Environment,
  Float,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import { MathUtils } from "three";

const MODEL_URL = "/models/justice.glb";

function Model({ onReady }) {
  const { scene } = useGLTF(MODEL_URL);

  useEffect(() => {
    onReady();
  }, [onReady]);

return <primitive object={scene} rotation={[0, 0, 0]} />;
}

function Rig({ children }) {
  const group = useRef();

  useFrame((state) => {
    const { x, y } = state.pointer;
    group.current.rotation.y = MathUtils.lerp(
      group.current.rotation.y,
      x * 0.4,
      0.05
    );
    group.current.rotation.x = MathUtils.lerp(
      group.current.rotation.x,
      -y * 0.12,
      0.05
    );
  });

  return <group ref={group}>{children}</group>;
}

export default function LawScene({ onReady }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.5, 6], fov: 35 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />

      <Environment frames={1} resolution={256}>
        <Lightformer
          intensity={2}
          position={[0, 5, -5]}
          scale={[10, 10, 1]}
        />
        <Lightformer
          intensity={1.5}
          position={[-5, 1, 2]}
          rotation-y={Math.PI / 2}
          scale={[10, 5, 1]}
        />
        <Lightformer
          intensity={1.5}
          position={[5, 1, 2]}
          rotation-y={-Math.PI / 2}
          scale={[10, 5, 1]}
        />
      </Environment>

      <Rig>
        <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
          <Bounds fit margin={1.2}>
            <Center>
              <Model onReady={onReady} />
            </Center>
          </Bounds>
        </Float>
      </Rig>
    </Canvas>
  );
}

useGLTF.preload(MODEL_URL);