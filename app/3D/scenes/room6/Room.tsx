'use client';

import React, { Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { useGLTF } from '@react-three/drei';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { ThreeElements } from '@react-three/fiber';

type RoomProps = {
  modelPath: string;
  collider?: boolean;
  exitColliderPosition?: [number, number, number];
  redirectUrl?: string;
  scale?: [number, number, number];
} & ThreeElements['group'];

export default function Room({
  modelPath,
  scale = [1, 1, 1],
  collider = true,
  exitColliderPosition = [25.5, 7.8, -43], // ← موقع المصادم
  redirectUrl = '/content',             // ← الرابط الذي يتم الذهاب إليه
  ...props
}: RoomProps) {
  const { scene } = useGLTF(modelPath);
  const router = useRouter();

  const handleCollision = () => {
    router.push(redirectUrl);
  };

  return (
    <Suspense fallback={null}>
      <group {...props} scale={scale}>
        {/* النموذج الرئيسي للغرفة */}
        <RigidBody type="fixed" colliders={collider ? 'trimesh' : false}>
          <primitive object={scene} />
        </RigidBody>

        {/* المصادم الأسود عند الباب */}
        <RigidBody type="fixed" colliders={false}>
          <CuboidCollider
            args={[5, 8, 0.1]}
            position={exitColliderPosition}
            rotation={[0, 0, 0]}
            onCollisionEnter={handleCollision}
          />
          <mesh
            position={exitColliderPosition}
            rotation={[0, 0, 0]}
            visible={true}
          >
            <boxGeometry args={[8, 15, 0.2]} />
            <meshStandardMaterial color="black" transparent opacity={.1} />
          </mesh>
        </RigidBody>
      </group>
    </Suspense>
  );
}

useGLTF.preload('/models/buildings/clinic.glb');
