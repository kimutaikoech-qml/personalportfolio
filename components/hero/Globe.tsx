"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line, PointMaterial, Points } from "@react-three/drei";
import { BrainCircuit } from "lucide-react";
import { Component, useEffect, useMemo, useRef, useState, type ErrorInfo, type ReactNode } from "react";
import type { Group } from "three";

function BrainFallback() {
  return <div className="brain-fallback absolute inset-0 grid place-items-center">
    <div className="brain-fallback__orbit" />
    <div className="brain-fallback__orbit brain-fallback__orbit--second" />
    <BrainCircuit className="brain-fallback__icon" strokeWidth={0.75} />
  </div>;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // The CSS brain remains available when a browser cannot create a WebGL context.
  }

  render() {
    return this.state.failed ? <BrainFallback /> : this.props.children;
  }
}

function createHemisphere(side: -1 | 1, count: number) {
  const data = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const ripple = 1 + 0.055 * Math.sin(theta * 5 + y * 15);
      const x = Math.abs(Math.cos(theta) * radius) * 1.42 * ripple;
      const taper = y < -0.45 ? 1 + (y + 0.45) * 0.22 : 1;
      data[i * 3] = side * (0.13 + x) * taper;
      data[i * 3 + 1] = y * 1.62;
      data[i * 3 + 2] = Math.sin(theta) * radius * 1.18 * ripple * taper;
    }
    return data;
}

function NeuralBrain() {
  const group = useRef<Group>(null);
  const left = useMemo(() => createHemisphere(-1, 1050), []);
  const right = useMemo(() => createHemisphere(1, 1050), []);
  const paths = useMemo(() => Array.from({ length: 13 }, (_, line) => {
    const side = line % 2 === 0 ? -1 : 1;
    const latitude = -1.12 + (line % 7) * 0.37;
    return Array.from({ length: 34 }, (_, index) => {
      const angle = -1.34 + (index / 33) * 2.68;
      return [side * (0.2 + Math.cos(angle) * (1.22 - Math.abs(latitude) * 0.16)), latitude + Math.sin(index * 0.82 + line) * 0.07, Math.sin(angle) * 1.08] as [number, number, number];
    });
  }), []);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) group.current.rotation.y += delta * 0.075;
    group.current.rotation.x = -0.08 + Math.sin(state.clock.elapsedTime * 0.18) * 0.025;
  });

  return <group ref={group} rotation={[-0.08, -0.42, 0.03]}>
    <Points positions={left} stride={3} frustumCulled><PointMaterial transparent color="#38bdf8" size={0.024} sizeAttenuation depthWrite={false} opacity={0.72} /></Points>
    <Points positions={right} stride={3} frustumCulled><PointMaterial transparent color="#60a5fa" size={0.024} sizeAttenuation depthWrite={false} opacity={0.72} /></Points>
    {paths.map((points, index) => <Line key={index} points={points} color={index % 2 ? "#2563eb" : "#0ea5e9"} transparent opacity={0.2} lineWidth={0.55} />)}
    <mesh position={[0, -1.12, -0.05]} scale={[0.78, 0.52, 0.72]}><icosahedronGeometry args={[1, 2]} /><meshBasicMaterial color="#2563eb" wireframe transparent opacity={0.11} /></mesh>
  </group>;
}

export default function Globe() {
  const [canUseWebGL, setCanUseWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    if (window.innerWidth < 768) {
      setCanUseWebGL(false);
      return;
    }

    const testCanvas = document.createElement("canvas");
    const context = testCanvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true })
      ?? testCanvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    setCanUseWebGL(Boolean(context));
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }, []);

  return <div className="absolute inset-0" aria-hidden="true">
    {canUseWebGL === false && <BrainFallback />}
    {canUseWebGL === true && <WebGLErrorBoundary><Canvas dpr={1} camera={{ position: [0, 0, 6.3], fov: 48 }} gl={{ alpha: true, antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: false }} fallback={<BrainFallback />}><NeuralBrain /></Canvas></WebGLErrorBoundary>}
  </div>;
}
