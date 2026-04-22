'use client';

import React, {
  forwardRef,
  useRef,
  useImperativeHandle,
} from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CapsuleCollider, RapierRigidBody } from '@react-three/rapier';
import * as THREE from 'three';

interface PlayerProps {
  onPositionChange?: (position: THREE.Vector3) => void;
  movementInput?: { x: number; y: number };
  camera?: THREE.Camera | null; // ✅ جديد: الكاميرا لربط الاتجاه
  position?: [number, number, number];
  scale?: [number, number, number];
  speed?: number;
}

const SPEED = 5;

const Player = forwardRef<THREE.Object3D, PlayerProps>(
  (
    {
      onPositionChange,
      movementInput = { x: 0, y: 0 },
      camera = null,
      position = [20, 1.5, 20],
      scale = [1, 1, 1],
      speed = SPEED,
    },
    externalRef
  ) => {
    const rigidBodyRef = useRef<RapierRigidBody>(null);
    const objectRef = useRef<THREE.Group>(null);
    const lastNotifiedPosition = useRef(new THREE.Vector3());

    useImperativeHandle(externalRef, () => objectRef.current!);

    useFrame(() => {
      if (!rigidBodyRef.current) return;

      // ✅ منطق الحركة الجديد (مرتبط بالكاميرا)
      const moveDir = new THREE.Vector3();

      if (camera) {
        const forward = new THREE.Vector3();
        camera.getWorldDirection(forward);
        forward.y = 0; // تجاهل المحور الرأسي
        forward.normalize();

        const right = new THREE.Vector3();
        right.crossVectors(new THREE.Vector3(0, 1, 0), forward).normalize();

        moveDir.addScaledVector(forward, -movementInput.y);   // قدام / ورا
        moveDir.addScaledVector(right, -movementInput.x);    // يمين / شمال
      } else {
        // fallback لو مفيش كاميرا
        moveDir.set(movementInput.x, 0, movementInput.y);
      }

      moveDir.normalize().multiplyScalar(speed);

      // Apply movement
      const linvelY = rigidBodyRef.current.linvel().y;
      rigidBodyRef.current.setLinvel(
        { x: moveDir.x, y: linvelY, z: moveDir.z },
        true
      );

      // Get current position
      const pos = rigidBodyRef.current.translation();

      // Fallback: Reset if player falls
      if (pos.y < -20) {
        rigidBodyRef.current.setTranslation({ x: 20, y: 2, z: 20 }, true);
        rigidBodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
        return;
      }

      // Update object position
      if (objectRef.current) {
        objectRef.current.position.set(pos.x, pos.y, pos.z);
      }

      // Notify position changes only when significant movement occurs
      const currentPos = new THREE.Vector3(pos.x, pos.y, pos.z);
      if (currentPos.distanceToSquared(lastNotifiedPosition.current) > 0.01) {
        lastNotifiedPosition.current.copy(currentPos);
        onPositionChange?.(currentPos.clone());
      }
    });

    return (
      <group ref={objectRef} name="player-group">
        <RigidBody
          ref={rigidBodyRef}
          name="player"
          type="dynamic"
          colliders={false}
          position={position}
          scale={scale}
          enabledRotations={[false, false, false]}
          mass={1}
          friction={1}
          linearDamping={2}
          angularDamping={2}
          canSleep={false}
        >
          <CapsuleCollider args={[0.6, 3]} />
          
          {/* Optional: Visible player representation */}
          <mesh visible={false} name="player-body">
            <capsuleGeometry args={[0.5, 1, 8, 16]} />
            <meshStandardMaterial color="blue" />
          </mesh>
        </RigidBody>
      </group>
    );
  }
);

Player.displayName = 'Player';
export default Player;
