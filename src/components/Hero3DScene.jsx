import React, { useRef, useMemo, useState, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, OrbitControls } from '@react-three/drei';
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

function GraduationCap({ reducedMotion, onBoost }) {
  const capRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!capRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    capRef.current.rotation.y = t * (hovered ? 0.95 : 0.42) + state.pointer.x * 0.3;
    capRef.current.rotation.x = Math.sin(t * 0.5) * 0.09 + state.pointer.y * 0.14;
    const targetScale = hovered ? 1.18 : 1.08;
    capRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.8}
      rotationIntensity={reducedMotion ? 0 : 0.28}
      floatIntensity={reducedMotion ? 0 : 0.6}
    >
      <group
        ref={capRef}
        position={[0, 0.9, 0]}
        scale={1.08}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'grab';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={onBoost}
      >
        {/* Mortarboard top */}
        <mesh position={[0, 0.24, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <boxGeometry args={[1.65, 0.08, 1.65]} />
          <meshStandardMaterial
            color="#D4AF37"
            metalness={0.82}
            roughness={0.18}
          />
        </mesh>

        {/* Inner navy accent trim */}
        <mesh position={[0, 0.29, 0]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[1.38, 0.015, 1.38]} />
          <meshStandardMaterial color="#071B33" metalness={0.35} roughness={0.45} />
        </mesh>

        {/* Cap crown */}
        <mesh position={[0, -0.05, 0]} castShadow>
          <cylinderGeometry args={[0.52, 0.58, 0.52, 32]} />
          <meshStandardMaterial color="#102A43" metalness={0.3} roughness={0.5} />
        </mesh>

        {/* Gold band */}
        <mesh position={[0, -0.27, 0]}>
          <cylinderGeometry args={[0.585, 0.59, 0.08, 32]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.18} />
        </mesh>

        {/* Top center button */}
        <mesh position={[0, 0.31, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#E8CC6B" metalness={0.85} roughness={0.18} />
        </mesh>

        {/* Tassel cord */}
        <mesh position={[0.42, 0.29, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.018, 0.018, 0.85, 8]} />
          <meshStandardMaterial color="#E8CC6B" metalness={0.75} roughness={0.22} />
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
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!bookRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    bookRef.current.rotation.y =
      rotation[1] + Math.sin(t * 0.45 + position[0]) * 0.22 + (hovered ? 0.45 : 0);
    const targetScale = hovered ? scale * 1.12 : scale;
    bookRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <Float
      speed={reducedMotion ? 0 : speed}
      rotationIntensity={reducedMotion ? 0 : 0.22}
      floatIntensity={reducedMotion ? 0 : 0.48}
    >
      <group
        ref={bookRef}
        position={position}
        rotation={rotation}
        scale={scale}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <mesh position={[0, -0.09, 0]}>
          <boxGeometry args={[1.15, 0.04, 0.82]} />
          <meshStandardMaterial color={coverColor} roughness={0.4} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <boxGeometry args={[1.15, 0.04, 0.82]} />
          <meshStandardMaterial color={coverColor} roughness={0.4} metalness={0.25} />
        </mesh>
        <mesh position={[-0.56, 0, 0]}>
          <boxGeometry args={[0.05, 0.22, 0.82]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.22} metalness={0.8} />
        </mesh>
        <mesh position={[0.02, 0, 0]}>
          <boxGeometry args={[1.06, 0.15, 0.76]} />
          <meshStandardMaterial color="#F7F9FC" roughness={0.85} metalness={0.0} />
        </mesh>
      </group>
    </Float>
  );
}

function GlassmorphicElements({ reducedMotion }) {
  const ringRef = useRef();
  const ring2Ref = useRef();
  const oct1Ref = useRef();
  const oct2Ref = useRef();
  const globeRef = useRef();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.18;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.3) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.14;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.25) * 0.1;
    }
    if (oct1Ref.current) {
      oct1Ref.current.rotation.x = t * 0.4;
      oct1Ref.current.rotation.y = t * 0.5;
    }
    if (oct2Ref.current) {
      oct2Ref.current.rotation.y = -t * 0.35;
      oct2Ref.current.rotation.z = t * 0.25;
    }
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.25;
    }
  });

  return (
    <>
      {/* Golden orbital ring */}
      <mesh ref={ringRef} position={[0, 0.05, -0.4]}>
        <torusGeometry args={[2.1, 0.016, 16, 100]} />
        <meshStandardMaterial
          color="#D4AF37"
          metalness={0.88}
          roughness={0.18}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Frosted glass secondary ring */}
      <mesh ref={ring2Ref} position={[0, 0.05, -0.4]}>
        <torusGeometry args={[1.75, 0.03, 16, 100]} />
        <meshPhysicalMaterial
          color="#EAF2FF"
          roughness={0.12}
          metalness={0.1}
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Floating Glass Knowledge Sphere */}
      <Float speed={reducedMotion ? 0 : 1.7} floatIntensity={reducedMotion ? 0 : 0.45}>
        <group ref={globeRef} position={[1.45, 0.95, 0.15]}>
          <mesh>
            <icosahedronGeometry args={[0.32, 1]} />
            <meshStandardMaterial
              color="#D4AF37"
              wireframe
              transparent
              opacity={0.6}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.22, 24, 24]} />
            <meshPhysicalMaterial
              color="#60A5FA"
              roughness={0.1}
              metalness={0.15}
              transparent
              opacity={0.45}
            />
          </mesh>
        </group>
      </Float>

      {/* Floating geometric octahedrons */}
      <Float speed={reducedMotion ? 0 : 2} floatIntensity={reducedMotion ? 0 : 0.6}>
        <mesh ref={oct1Ref} position={[-1.65, 1.15, 0.25]}>
          <octahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.82} roughness={0.18} />
        </mesh>
      </Float>

      <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={reducedMotion ? 0 : 0.5}>
        <mesh ref={oct2Ref} position={[1.55, -0.95, 0.4]}>
          <icosahedronGeometry args={[0.22, 0]} />
          <meshPhysicalMaterial
            color="#93C5FD"
            metalness={0.35}
            roughness={0.15}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>
    </>
  );
}

function SceneContent({ reducedMotion, pulseCount }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      state.pointer.x * 0.22,
      0.05
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      state.pointer.y * 0.16,
      0.05
    );
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 6, 5]} intensity={1.9} color="#FFF8E7" />
      <directionalLight position={[-5, -3, 3]} intensity={0.85} color="#60A5FA" />
      <pointLight position={[0, 2.5, 2]} intensity={1.4} color="#D4AF37" />

      <group ref={groupRef} key={pulseCount}>
        <GraduationCap reducedMotion={reducedMotion} onBoost={() => {}} />

        <AcademicBook
          position={[-0.8, -0.5, 0.35]}
          rotation={[0.18, 0.45, -0.12]}
          coverColor="#102A43"
          scale={0.92}
          reducedMotion={reducedMotion}
          speed={1.5}
        />
        <AcademicBook
          position={[0.88, -0.35, -0.1]}
          rotation={[-0.12, -0.55, 0.15]}
          coverColor="#1D4ED8"
          scale={0.85}
          reducedMotion={reducedMotion}
          speed={1.7}
        />
        <AcademicBook
          position={[-0.08, -1.25, 0.15]}
          rotation={[0.08, 0.15, 0.06]}
          coverColor="#071B33"
          scale={1.0}
          reducedMotion={reducedMotion}
          speed={1.3}
        />

        <GlassmorphicElements reducedMotion={reducedMotion} />
      </group>

      {!reducedMotion && (
        <Sparkles
          count={46}
          scale={5.2}
          size={2.6}
          speed={0.4}
          opacity={0.7}
          color="#E8CC6B"
        />
      )}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.65}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />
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
      <div className="relative h-[340px] sm:h-[420px] lg:h-[540px] w-full select-none">
        {/* Frosted glassmorphic aura behind 3D composition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-white/15 bg-gradient-to-br from-white/10 via-[#D4AF37]/10 to-transparent backdrop-blur-md shadow-[0_0_80px_rgba(212,175,55,0.2)]"
        />

        <Canvas
          camera={{ position: [0, 0.1, 5.4], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <SceneContent reducedMotion={reducedMotion} pulseCount={0} />
        </Canvas>

        {/* Subtle interactive 3D hint pill */}
        <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-[#071B33]/55 px-3.5 py-1 backdrop-blur-md">
          <span className="font-nav text-[11px] font-medium tracking-wider text-white/80">
            Interactive 3D • Drag to Rotate
          </span>
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
