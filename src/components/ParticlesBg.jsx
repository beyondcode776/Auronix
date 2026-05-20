import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

function StarField(props) {
  const ref = useRef();
  
  // Custom manual generation of random sphere points to ensure stability without external math packages
  const points = useMemo(() => {
    const count = 1200;
    const tempPositions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 2.5; // Radius dispersion
      
      tempPositions[i] = r * Math.sin(phi) * Math.cos(theta);
      tempPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      tempPositions[i + 2] = r * Math.cos(phi);
    }
    return tempPositions;
  }, []);

  useFrame((state, delta) => {
    // Slow galactic drift rotation
    if (ref.current) {
      ref.current.rotation.x -= delta / 25;
      ref.current.rotation.y -= delta / 35;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 6]}>
      <Points ref={ref} positions={points} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#00f0ff"
          size={0.007}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>
    </group>
  );
}

export default function ParticlesBg() {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-50 bg-[#030014]">
      {/* Dynamic glow overlays for depth */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full glow-radial-purple pointer-events-none opacity-45"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full glow-radial-blue pointer-events-none opacity-45"></div>
      
      <Canvas camera={{ position: [0, 0, 1.2], fov: 75 }}>
        <StarField />
      </Canvas>
    </div>
  );
}
