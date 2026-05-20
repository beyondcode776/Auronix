import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';

function InteractiveMesh() {
  const orbRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Smooth baseline rotations for all layers
    if (orbRef.current) {
      orbRef.current.rotation.x = time * 0.15;
      orbRef.current.rotation.y = time * 0.2;
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.x = -time * 0.1;
      ringRef1.current.rotation.y = -time * 0.25;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.x = time * 0.08;
      ringRef2.current.rotation.z = -time * 0.18;
    }
    
    // Smooth mouse-follow dynamics
    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;
    
    if (orbRef.current) {
      orbRef.current.position.x = mouseX * 0.25;
      orbRef.current.position.y = mouseY * 0.25;
    }
    if (ringRef1.current) {
      ringRef1.current.position.x = mouseX * 0.18;
      ringRef1.current.position.y = mouseY * 0.18;
    }
    if (ringRef2.current) {
      ringRef2.current.position.x = mouseX * 0.12;
      ringRef2.current.position.y = mouseY * 0.12;
    }
  });

  return (
    <group>
      {/* Inner Distorting Cyber Fluid Orb */}
      <mesh ref={orbRef} scale={1.35}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color="#8b00ff"
          roughness={0.15}
          metalness={0.95}
          distort={0.4}
          speed={2.0}
          wireframe={false}
        />
      </mesh>

      {/* Outer Rotating Cyber Grid 1 */}
      <mesh ref={ringRef1} scale={1.85}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.25}
        />
      </mesh>
      
      {/* Outer Rotating Cyber Grid 2 */}
      <mesh ref={ringRef2} scale={1.87}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#ff007f"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}

export default function HeroOrb() {
  return (
    <div className="w-full h-[320px] sm:h-[400px] md:h-[480px] lg:h-[550px] relative select-none">
      {/* Background shadow glow */}
      <div className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-cyber-purple/20 blur-[90px] animate-pulse-slow"></div>
      <div className="absolute inset-0 m-auto w-48 h-48 rounded-full bg-cyber-blue/15 blur-[70px] animate-glow-pulse"></div>

      <Canvas camera={{ position: [0, 0, 4.2], fov: 55 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.8} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={1.8} color="#bd00ff" />
        <pointLight position={[0, 0, 5]} intensity={0.8} color="#ffffff" />
        <directionalLight position={[0, 5, 2]} intensity={1.2} color="#00ffd8" />
        <InteractiveMesh />
      </Canvas>
    </div>
  );
}
