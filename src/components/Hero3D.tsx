import { Canvas, useFrame } from "@react-three/fiber";
import { 
  Stage, 
  Float, 
  PerspectiveCamera,
  Environment,
  ContactShadows,
  Html,
  MeshDistortMaterial
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useScroll } from "framer-motion";
import * as THREE from "three";
import { getRandomREImage } from "@/src/constants";

function EngineModel() {
  const groupRef = useRef<THREE.Group>(null);
  const { scrollYProgress } = useScroll();
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const progress = scrollYProgress.get();
    
    // Target rotation and position
    const targetRotationY = progress * Math.PI * 4;
    const targetPositionX = THREE.MathUtils.lerp(0, 2, Math.sin(progress * Math.PI));
    const targetScale = 1 + Math.sin(progress * Math.PI) * 0.5;

    // Smoothly interpolate
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.1);
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetPositionX, 0.1);
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1));
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <group rotation={[0, Math.PI / 4, 0]}>
          {/* Restored the previous 3D object */}
          <mesh>
            <torusKnotGeometry args={[1, 0.3, 128, 32]} />
            <MeshDistortMaterial 
              color="#FF6B00" 
              speed={2} 
              distort={0.4} 
              metalness={0.9} 
              roughness={0.1} 
            />
          </mesh>
          
          {/* Embedded Text Labels */}
          <Html distanceFactor={10} position={[1.5, 1, 0]}>
            <div className="whitespace-nowrap pointer-events-none">
              <div className="bg-brand-orange text-brand-black px-3 py-1 rounded-full font-heading font-bold text-xs shadow-[0_0_20px_rgba(255,107,0,0.5)]">
                FORGED STEEL
              </div>
            </div>
          </Html>
          
          <Html distanceFactor={10} position={[-1.5, -1, 0]}>
            <div className="whitespace-nowrap pointer-events-none">
              <div className="bg-white/10 backdrop-blur-md text-white px-3 py-1 rounded-full font-heading font-bold text-xs border border-white/20">
                PRECISION VALVES
              </div>
            </div>
          </Html>
        </group>
        
        {/* Mechanical Details */}
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[Math.sin(i) * 2, Math.cos(i) * 2, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#C0C0C0" metalness={1} roughness={0.1} />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-full fixed inset-0 -z-10 bg-brand-black">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        <Suspense fallback={null}>
          <Environment preset="night" />
          <ambientLight intensity={0.2} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <Stage environment="night" intensity={0.5} shadows="contact" adjustCamera={false}>
            <EngineModel />
          </Stage>
          
          <ContactShadows 
            position={[0, -3, 0]} 
            opacity={0.4} 
            scale={20} 
            blur={2} 
            far={4.5} 
          />
        </Suspense>
      </Canvas>
      
      {/* Background Bike Image Overlay (Subtle) */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none">
        <img 
          src={getRandomREImage()} 
          alt="Royal Enfield Background" 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
      </div>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-brand-black/40 via-transparent to-brand-black pointer-events-none" />
    </div>
  );
}

