"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

const PARTICLE_COUNT = 4000;

// Geometries
function generateSphere(radius = 2.2) {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
}

function generateTorus(radius = 1.5, tube = 0.6) {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const u = Math.random() * Math.PI * 2;
        const v = Math.random() * Math.PI * 2;
        positions[i * 3] = (radius + tube * Math.cos(v)) * Math.cos(u);
        positions[i * 3 + 1] = (radius + tube * Math.cos(v)) * Math.sin(u);
        positions[i * 3 + 2] = tube * Math.sin(v);
    }
    return positions;
}

function generateBox(size = 3) {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        // Only surface of the box
        const side = Math.floor(Math.random() * 6);
        let x, y, z;
        const u = (Math.random() - 0.5) * size;
        const v = (Math.random() - 0.5) * size;
        const d = size / 2;

        if (side === 0) { x = d; y = u; z = v; }
        else if (side === 1) { x = -d; y = u; z = v; }
        else if (side === 2) { x = u; y = d; z = v; }
        else if (side === 3) { x = u; y = -d; z = v; }
        else if (side === 4) { x = u; y = v; z = d; }
        else { x = u; y = v; z = -d; }

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
    }
    return positions;
}

function generateGalaxy(radius = 3) {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const r = Math.random() * radius;
        const theta = Math.random() * Math.PI * 2;
        const yOffset = (Math.random() - 0.5) * (1 - r/radius); // Thicker at center
        positions[i * 3] = r * Math.cos(theta);
        positions[i * 3 + 1] = yOffset;
        positions[i * 3 + 2] = r * Math.sin(theta);
    }
    return positions;
}

const MorphingParticles = ({ activeIndex }) => {
    const pointsRef = useRef(null);
    const materialRef = useRef(null);

    // Initial shape
    const currentPositions = useRef(generateSphere());
    const targetPositions = useRef(generateSphere());
    const progress = useRef({ value: 0 });

    const shapes = useMemo(() => [
        generateSphere(),    // 0: About
        generateTorus(),     // 1: Frontend
        generateBox(),       // 2: Backend
        generateGalaxy(),    // 3: Open Source
        generateSphere(),    // 4: Contact
    ], []);

    const colors = ["#00f2fe", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"];

    useEffect(() => {
        // Set new target
        targetPositions.current = shapes[activeIndex] || shapes[0];
        
        // Morph animation
        progress.current.value = 0;
        gsap.to(progress.current, {
            value: 1,
            duration: 1.8,
            ease: "expo.inOut" // Explosive snap effect
        });

        // Color transition
        if (materialRef.current) {
            gsap.to(materialRef.current.color, {
                r: new THREE.Color(colors[activeIndex] || colors[0]).r,
                g: new THREE.Color(colors[activeIndex] || colors[0]).g,
                b: new THREE.Color(colors[activeIndex] || colors[0]).b,
                duration: 1.5,
                ease: "power2.out"
            });
        }
    }, [activeIndex, shapes]);

    useFrame((state) => {
        if (!pointsRef.current) return;

        const positions = pointsRef.current.geometry.attributes.position.array;
        const p = progress.current.value;

        // Perform lerp
        if (p < 1 && p > 0) {
            for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
                // Add a little randomness based on progress for "explosion" feel
                const noise = (Math.random() - 0.5) * Math.sin(p * Math.PI) * 0.5;
                
                positions[i] = THREE.MathUtils.lerp(
                    currentPositions.current[i],
                    targetPositions.current[i],
                    p
                ) + noise;
            }
            pointsRef.current.geometry.attributes.position.needsUpdate = true;
        }

        // Commit target when done
        if (p === 1) {
            for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
                currentPositions.current[i] = targetPositions.current[i];
                positions[i] = targetPositions.current[i];
            }
            progress.current.value = 0;
            pointsRef.current.geometry.attributes.position.needsUpdate = true;
        }

        // Constant idle rotation
        pointsRef.current.rotation.y = state.clock.elapsedTime * 0.2;
        pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    });

    return (
        <Points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={PARTICLE_COUNT}
                    array={currentPositions.current}
                    itemSize={3}
                />
            </bufferGeometry>
            <PointMaterial
                ref={materialRef}
                transparent
                color="#00f2fe"
                size={0.04}
                sizeAttenuation={true}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
            />
        </Points>
    );
};

export default function ParticleMorphCanvas({ activeIndex }) {
    return (
        <div style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}>
            <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
                <ambientLight intensity={0.5} />
                <MorphingParticles activeIndex={activeIndex} />
            </Canvas>
        </div>
    );
}
