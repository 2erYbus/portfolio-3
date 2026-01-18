'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float } from '@react-three/drei';
import { Suspense } from 'react';

function GeometricShape() {
    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <mesh rotation={[0, 0, 0]}>
                <boxGeometry args={[2.5, 2.5, 2.5]} />
                <meshStandardMaterial
                    color="#000"
                    emissive="#3B82F6"
                    emissiveIntensity={0.5}
                    roughness={0.1}
                    metalness={1}
                    wireframe
                />
            </mesh>
            <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
                <boxGeometry args={[1.5, 1.5, 1.5]} />
                <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={2} wireframe />
            </mesh>
        </Float>
    );
}

export function CanvasWrapper() {
    return (
        <div className="absolute inset-0 z-0 opacity-40">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <Suspense fallback={null}>
                    <Environment preset="city" />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#3B82F6" />
                    <GeometricShape />
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                </Suspense>
            </Canvas>
        </div>
    );
}
