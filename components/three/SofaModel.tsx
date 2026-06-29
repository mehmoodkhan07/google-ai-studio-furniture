import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { useConfigStore } from '../../stores/configStore';

interface SofaModelProps {
  fabricColorHex: string;
  woodColorHex: string;
  autoRotate?: boolean;
  rotateSpeed?: number;
  widthCm?: number;
}

export function SofaModel({
  fabricColorHex,
  woodColorHex,
  autoRotate = false,
  rotateSpeed = 0.003,
  widthCm = 248,
}: SofaModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const fabricMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const woodMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const prevFabric = useRef(fabricColorHex);
  const prevWood = useRef(woodColorHex);

  const { adminSettings } = useConfigStore();
  const cushionCount = adminSettings?.cushionCount || 3;
  const legThickness = adminSettings?.legThickness || 0.06;
  const legHeight = adminSettings?.legHeight || 0.24;
  const modelScale = adminSettings?.modelScale || 1.0;

  // Map fabric options to custom rough/metallic textures or standard luxury finishes
  const fabricMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(fabricColorHex),
    roughness: 0.85,
    metalness: 0.0,
  });

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(woodColorHex),
    roughness: 0.4,
    metalness: 0.05,
  });

  // Track materials to update them inside lerps
  if (!fabricMatsRef.current.includes(fabricMaterial)) {
    fabricMatsRef.current.push(fabricMaterial);
  }
  if (!woodMatsRef.current.includes(woodMaterial)) {
    woodMatsRef.current.push(woodMaterial);
  }

  // Animate material color changes via GSAP proxy
  const animateMaterial = (
    mats: THREE.MeshStandardMaterial[],
    targetHex: string,
    duration = 0.6
  ) => {
    const target = new THREE.Color(targetHex);
    mats.forEach((mat) => {
      const proxy = { r: mat.color.r, g: mat.color.g, b: mat.color.b };
      gsap.to(proxy, {
        r: target.r,
        g: target.g,
        b: target.b,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          mat.color.setRGB(proxy.r, proxy.g, proxy.b);
          mat.needsUpdate = true;
        },
      });
    });
  };

  useFrame((state, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * rotateSpeed * 60;
    }
  });

  useEffect(() => {
    if (prevFabric.current !== fabricColorHex) {
      animateMaterial(fabricMatsRef.current, fabricColorHex, 0.6);
      prevFabric.current = fabricColorHex;
    }
  }, [fabricColorHex]);

  useEffect(() => {
    if (prevWood.current !== woodColorHex) {
      animateMaterial(woodMatsRef.current, woodColorHex, 0.4);
      prevWood.current = woodColorHex;
    }
  }, [woodColorHex]);

  // Dynamic width scale based on selected width widthCm (ranging from 180 to 320 cm)
  const widthScale = widthCm / 248; // Base width is 248cm

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={[modelScale, modelScale, modelScale]}>
      {/* Base frame */}
      <mesh castShadow receiveShadow position={[0, 0.1, 0]} material={woodMaterial}>
        <boxGeometry args={[2.8 * widthScale, 0.2, 1.0]} />
      </mesh>
      
      {/* Seat cushion */}
      <mesh castShadow position={[0, 0.28, 0.05]} material={fabricMaterial}>
        <boxGeometry args={[2.6 * widthScale, 0.18, 0.85]} />
      </mesh>
      
      {/* Backrest */}
      <mesh castShadow position={[0, 0.7, -0.42]} material={fabricMaterial}>
        <boxGeometry args={[2.6 * widthScale, 0.65, 0.15]} />
      </mesh>
      
      {/* Arm left */}
      <mesh castShadow position={[-1.37 * widthScale - 0.01, 0.4, 0]} material={fabricMaterial}>
        <boxGeometry args={[0.15, 0.45, 1.0]} />
      </mesh>
      
      {/* Arm right */}
      <mesh castShadow position={[1.37 * widthScale + 0.01, 0.4, 0]} material={fabricMaterial}>
        <boxGeometry args={[0.15, 0.45, 1.0]} />
      </mesh>
      
      {/* Legs (4) */}
      {[
        [-1.2 * widthScale, -0.35],
        [1.2 * widthScale, -0.35],
        [-1.2 * widthScale, 0.35],
        [1.2 * widthScale, 0.35]
      ].map(([x, z], i) => (
        <mesh key={i} castShadow position={[x, -legHeight / 2, z]} material={woodMaterial}>
          <boxGeometry args={[legThickness, legHeight, legThickness]} />
        </mesh>
      ))}
      
      {/* Dynamic Back cushions based on cushionCount */}
      {Array.from({ length: cushionCount }).map((_, idx) => {
        const totalWidth = 2.6 * widthScale;
        const cushionWidth = (totalWidth / cushionCount) * 0.95;
        
        // Spacing from left to right
        const step = totalWidth / cushionCount;
        const startX = -totalWidth / 2 + step / 2;
        const x = startX + idx * step;
        
        return (
          <mesh
            key={idx}
            castShadow
            position={[x, 0.71, -0.37]}
            rotation={[0.05 * (idx - (cushionCount - 1) / 2), 0, 0]}
            material={fabricMaterial}
          >
            <boxGeometry args={[cushionWidth, 0.55, 0.2]} />
          </mesh>
        );
      })}

      <ContactShadows
        opacity={0.35}
        scale={4}
        blur={2}
        far={1.5}
        resolution={256}
        color="#2E2C28"
        position={[0, -0.24, 0]}
      />
    </group>
  );
}
