import React, { useRef, useMemo, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center">
          <div className="h-56 w-56 rounded-full border border-[#D4AF37]/30 bg-[#102A43]/40 backdrop-blur-md" />
        </div>
      );
    }
    return this.props.children;
  }
}

function GraduationCap({ reducedMotion }) {
  const capRef = useRef();

  useFrame((state) => {
    if (!capRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    capRef.current.rotation.y = t * 0.38 + state.pointer.x * 0.25;
    capRef.current.rotation.x = Math.sin(t * 0.5) * 0.08 + state.pointer.y * 0.12;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.8}
      rotationIntensity={reducedMotion ? 0 : 0.25}
      floatIntensity={reducedMotion ? 0 : 0.55}
    >
      <group ref={capRef} position={[0, 0.85, 0]} scale={1.08}>
        {/* Mortarboard top */}
        <mesh position={[0, 0.24, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <boxGeometry args={[1.65, 0.08, 1.65]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.78}
            roughness={0.22}
          />
        </mesh>

        {/* Inner navy accent trim */}
        <mesh position={[0, 0.29, 0]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[1.38, 0.015, 1.38]} />
          <meshStandardMaterial
            color="#071B33"
            metalness={0.3}
            roughness={0.5}
          />
        </mesh>

        {/* Cap crown */}
        <mesh position={[0, -0.05, 0]} castShadow>
          <cylinderGeometry args={[0.52, 0.58, 0.52, 32]} />
          <meshStandardMaterial
            color="#102A43"
            metalness={0.25}
            roughness={0.55}
          />
        </mesh>

        {/* Gold band */}
        <mesh position={[0, -0.27, 0]}>
          <cylinderGeometry args={[0.585, 0.59, 0.08, 32]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Top center button */}
        <mesh position={[0, 0.31, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#E8CC6B" metalness={0.85} roughness={0.18} />
        </mesh>

        {/* Tassel cord */}
        <mesh position={[0.42, 0.29, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 0.85, 8]} />
          <meshStandardMaterial color="#E8CC6B" metalness={0.7} roughness={0.25} />
        </mesh>

        {/* Tassel drop */}
        <group position={[0.85, 0.02, 0]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 0.32, 8]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.75} roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <coneGeometry args={[0.085, 0.24, 16]} />
            <meshStandardMaterial color="#E8CC6B" metalness={0.75} roughness={0.3} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function AcademicBook({ position, rotation, coverColor, scale = 1, reducedMotion, speed = 1.4 }) {
  const bookRef = useRef();

  useFrame((state) => {
    if (!bookRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    bookRef.current.rotation.y = rotation[1] + Math.sin(t * 0.45 + position[0]) * 0.18;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : speed}
      rotationIntensity={reducedMotion ? 0 : 0.2}
      floatIntensity={reducedMotion ? 0 : 0.45}
    >
      <group ref={bookRef} position={position} rotation={rotation} scale={scale}>
        {/* Bottom cover */}
        <mesh position={[0, -0.09, 0]}>
          <boxGeometry args={[1.15, 0.04, 0.82]} />
          <meshStandardMaterial color={coverColor} roughness={0.45} metalness={0.2} />
        </mesh>
        {/* Top cover */}
        <mesh position={[0, 0.09, 0]}>
          <boxGeometry args={[1.15, 0.04, 0.82]} />
          <meshStandardMaterial color={coverColor} roughness={0.45} metalness={0.2} />
        </mesh>
        {/* Spine */}
        <mesh position={[-0.56, 0, 0]}>
          <boxGeometry args={[0.05, 0.22, 0.82]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.28} metalness={0.75} />
        </mesh>
        {/* Pages */}
        <mesh position={[0.02, 0, 0]}>
          <boxGeometry args={[1.06, 0.15, 0.76]} />
          <meshStandardMaterial color="#F7F9FC" roughness={0.85} metalness={0.0} />
        </mesh>
      </group>
    </Float>
  );
}

function GeometricAccents({ reducedMotion }) {
  const ringRef = useRef();
  const oct1Ref = useRef();
  const oct2Ref = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.3) * 0.1;
    }
    if (oct1Ref.current) {
      oct1Ref.current.rotation.x = t * 0.4;
      oct1Ref.current.rotation.y = t * 0.5;
    }
    if (oct2Ref.current) {
      oct2Ref.current.rotation.y = -t * 0.35;
      oct2Ref.current.rotation.z = t * 0.25;
    }
  });

  return (
    <>
      {/* Subtle golden orbital ring */}
      <mesh ref={ringRef} position={[0, 0.05, -0.4]}>
        <torusGeometry args={[2.05, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#D4AF37"
          metalness={0.85}
          roughness={0.2}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Floating geometric octahedrons */}
      <Float speed={reducedMotion ? 0 : 2} floatIntensity={reducedMotion ? 0 : 0.6}>
        <mesh ref={oct1Ref} position={[-1.65, 1.15, 0.25]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={reducedMotion ? 0 : 0.5}>
        <mesh ref={oct2Ref} position={[1.55, -0.85, 0.4]}>
          <icosahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color="#60A5FA"
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
      </Float>
    </>
  );
}

function SceneContent({ reducedMotion }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      state.pointer.x * 0.18,
      0.04
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      state.pointer.y * 0.14,
      0.04
    );
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#FFF8E7" />
      <directionalLight position={[-5, -3, 3]} intensity={0.75} color="#60A5FA" />
      <pointLight position={[0, 2.5, 2]} intensity={1.2} color="#D4AF37" />

      <group ref={groupRef}>
        <GraduationCap reducedMotion={reducedMotion} />

        {/* Floating Academic Books */}
        <AcademicBook
          position={[-0.75, -0.55, 0.35]}
          rotation={[0.18, 0.45, -0.12]}
          coverColor="#102A43"
          scale={0.92}
          reducedMotion={reducedMotion}
          speed={1.5}
        />
        <AcademicBook
          position={[0.85, -0.35, -0.1]}
          rotation={[-0.12, -0.55, 0.15]}
          coverColor="#1D4ED8"
          scale={0.85}
          reducedMotion={reducedMotion}
          speed={1.7}
        />
        <AcademicBook
          position={[-0.1, -1.25, 0.15]}
          rotation={[0.08, 0.15, 0.06]}
          coverColor="#071B33"
          scale={1.0}
          reducedMotion={reducedMotion}
          speed={1.3}
        />

        <GeometricAccents reducedMotion={reducedMotion} />
      </group>

      {!reducedMotion && (
        <Sparkles
          count={38}
          scale={4.8}
          size={2.4}
          speed={0.35}
          opacity={0.65}
          color="#E8CC6B"
        />
      )}
    </>
  );
}

export function Hero3DScene() {
  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  return (
    <WebGLErrorBoundary>
      <div className="relative h-[320px] sm:h-[400px] lg:h-[520px] w-full select-none">
        {/* Subtle ambient radial glow behind 3D scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#D4AF37]/15 blur-3xl"
        />
        <Canvas
          camera={{ position: [0, 0.1, 5.4], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <SceneContent reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
