import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useScroll, ScrollControls, Float, MeshDistortMaterial, Stars, Environment, Text } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const scroll = useScroll();

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Parallax rotation based on scroll
    const scrollOffset = scroll.offset;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1 + scrollOffset * Math.PI;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15 + scrollOffset * Math.PI * 0.5;
    
    // Move slightly based on scroll
    meshRef.current.position.y = -scrollOffset * 5; // Moves down as you scroll
    
    // Pulse scale
    const scale = 1 + Math.sin(state.clock.getElapsedTime()) * 0.05;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group>
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef} position={[2, 0, 0]}>
                <torusKnotGeometry args={[1, 0.3, 128, 16]} />
                <MeshDistortMaterial
                    color="#6d28d9"
                    attach="material"
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                    metalness={0.9}
                />
            </mesh>
        </Float>
        
        {/* Background Particles/Stars that move with scroll */}
        <Particles />
    </group>
  );
};

const Particles = () => {
    const scroll = useScroll();
    const ref = useRef<THREE.Group>(null);
    
    useFrame(() => {
        if(ref.current) {
            ref.current.rotation.y = scroll.offset * 0.2;
            ref.current.position.z = scroll.offset * 5;
        }
    })

    return (
        <group ref={ref}>
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        </group>
    )
}

const SceneLighting = () => {
    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} color="#0ea5e9" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#f472b6" />
        </>
    )
}

interface Experience3DProps {
    children: React.ReactNode;
}

const Experience3D: React.FC<Experience3DProps> = ({ children }) => {
  return (
    <div className="h-screen w-full relative bg-background">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]} // Optimize pixel ratio
        gl={{ antialias: true, alpha: true }}
      >
        <ScrollControls pages={4} damping={0.3}>
          <SceneLighting />
          <Environment preset="city" />
          <FloatingShape />
          {/* We use ScrollControls to manage the HTML overlay scrolling */}
          {children}
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default Experience3D;
