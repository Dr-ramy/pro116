'use client';

import React, {
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useCallback,
} from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { Objects } from '@/components/3D/objects/ObjectsData';

interface CameraControllerProps {
  mode?: 'first-person' | 'third-person';
  playerRef: React.RefObject<THREE.Object3D | null>;
  movementInput?: { x: number; y: number };
  cameraRotation?: { x: number; y: number };
  sensitivity?: number;
  cameraHeight?: number;
  rotationSpeed?: number;
  thirdPersonDistance?: number;
  thirdPersonHeight?: number;
  onPositionChange?: (position: THREE.Vector3) => void;
}

export interface CameraControllerRef {
  camera: THREE.PerspectiveCamera | null;
  toolHolder: THREE.Group | null;
  holdObject: (
    objectId: string,
    object: THREE.Object3D,
    offset?: THREE.Vector3
  ) => void;
  releaseObject: (objectId: string) => void;
  getHeldObject: () => string | null;
}

const CameraController = forwardRef<CameraControllerRef, CameraControllerProps>(
  (
    {
      mode = 'first-person',
      playerRef,
      movementInput = { x: 0, y: 0 },
      cameraRotation = { x: 0, y: 0 },
      sensitivity = 0.05,
      cameraHeight = 6,
      rotationSpeed = 1.0,
      thirdPersonDistance = 8,
      thirdPersonHeight = 4,
      onPositionChange,
    },
    ref
  ) => {
    const cameraRef = useRef<THREE.PerspectiveCamera>(null);
    const toolHolderRef = useRef<THREE.Group>(null);
    const heldObjectId = useRef<string | null>(null);

    const objectOriginalParents = useRef<Map<string, THREE.Object3D | null>>(
      new Map()
    );
    const objectOriginalTransforms = useRef<
      Map<
        string,
        { position: THREE.Vector3; rotation: THREE.Euler; scale: THREE.Vector3 }
      >
    >(new Map());

    const yaw = useRef(0);
    const pitch = useRef(0);
    const { scene } = useThree();

    // ✅ حمل المجسم
    const holdObject = useCallback(
      (
        objectId: string,
        object: THREE.Object3D,
        offset = new THREE.Vector3(0.4, -0.35, -0.7)
      ) => {
        if (!object) return;

        const objWithBody = object as THREE.Object3D & {
          rigidBody?: { setBodyType: (type: string, flag: boolean) => void };
        };
        const body = objWithBody.rigidBody;
        if (body && typeof body.setBodyType === 'function') {
          body.setBodyType('kinematicPosition', true);
        }

        console.log(`Holding object: ${objectId}`);

        objectOriginalParents.current.set(objectId, object.parent);
        objectOriginalTransforms.current.set(objectId, {
          position: object.position.clone(),
          rotation: object.rotation.clone(),
          scale: object.scale.clone(),
        });

        if (object.parent) object.parent.remove(object);

        const objData = Objects.find((o) => o.id === objectId);
        if (objData) {
          if (objData.holdOffset) object.position.set(...objData.holdOffset);
          else object.position.copy(offset);

          if (objData.rotation) object.rotation.set(...objData.rotation);
          else object.rotation.set(0, 0, 0);

          if (objData.scale)
            object.scale.set(objData.scale, objData.scale, objData.scale);
        } else {
          object.position.copy(offset);
          object.rotation.set(0, 0, 0);
        }

        toolHolderRef.current?.add(object);
        heldObjectId.current = objectId;
      },
      []
    );

    // ✅ إفلات المجسم
    const releaseObject = useCallback(
      (objectId: string) => {
        if (toolHolderRef.current && heldObjectId.current === objectId) {
          console.log(`Releasing object: ${objectId}`);

          const children = [...toolHolderRef.current.children];
          children.forEach((child) => {
            toolHolderRef.current?.remove(child);

            const childWithBody = child as THREE.Object3D & {
              rigidBody?: { setBodyType: (type: string, flag: boolean) => void };
            };
            const body = childWithBody.rigidBody;
            if (body && typeof body.setBodyType === 'function') {
              body.setBodyType('dynamic', true);
            }

            const originalParent = objectOriginalParents.current.get(objectId);
            if (originalParent) {
              originalParent.add(child);
            } else {
              scene.add(child);
            }

            const originalTransform =
              objectOriginalTransforms.current.get(objectId);
            if (originalTransform) {
              child.position.copy(originalTransform.position);
              child.rotation.copy(originalTransform.rotation);
              child.scale.copy(originalTransform.scale);
            }
          });

          heldObjectId.current = null;
        }
      },
      [scene]
    );

    const getHeldObject = useCallback(() => heldObjectId.current, []);

    // ✅ expose methods to parent
    useImperativeHandle(ref, () => ({
      camera: cameraRef.current,
      toolHolder: toolHolderRef.current,
      holdObject,
      releaseObject,
      getHeldObject,
    }));

    // ✅ init camera pos
    useEffect(() => {
      if (cameraRef.current && playerRef.current) {
        const playerPos = new THREE.Vector3();
        playerRef.current.getWorldPosition(playerPos);

        if (mode === 'first-person') {
          cameraRef.current.position.set(
            playerPos.x,
            playerPos.y + cameraHeight,
            playerPos.z
          );
        } else {
          cameraRef.current.position.set(
            playerPos.x,
            playerPos.y + thirdPersonHeight,
            playerPos.z + thirdPersonDistance
          );
        }
      }
    }, [mode, cameraHeight, thirdPersonDistance, thirdPersonHeight, playerRef]);

    // ✅ update كل فريم
    useFrame(() => {
      if (!cameraRef.current || !playerRef.current) return;

      const playerPos = new THREE.Vector3();
      playerRef.current.getWorldPosition(playerPos);

      yaw.current -= cameraRotation.x * sensitivity * rotationSpeed;
      pitch.current -= cameraRotation.y * sensitivity * rotationSpeed;
      pitch.current = Math.max(
        -Math.PI / 2,
        Math.min(Math.PI / 2, pitch.current)
      );

      if (mode === 'first-person') {
        cameraRef.current.position.set(
          playerPos.x,
          playerPos.y + cameraHeight,
          playerPos.z
        );
        cameraRef.current.rotation.set(pitch.current, yaw.current, 0, 'YXZ');

        toolHolderRef.current?.position.copy(cameraRef.current.position);
        toolHolderRef.current?.rotation.copy(cameraRef.current.rotation);
      } else {
        const idealCameraPos = new THREE.Vector3(
          playerPos.x - Math.sin(yaw.current) * thirdPersonDistance,
          playerPos.y + thirdPersonHeight,
          playerPos.z - Math.cos(yaw.current) * thirdPersonDistance
        );

        cameraRef.current.position.lerp(idealCameraPos, 0.1);
        cameraRef.current.lookAt(
          playerPos.x,
          playerPos.y + cameraHeight * 0.8,
          playerPos.z
        );

        toolHolderRef.current?.position.set(
          playerPos.x + Math.sin(yaw.current) * 0.5,
          playerPos.y + cameraHeight * 0.5,
          playerPos.z + Math.cos(yaw.current) * 0.5
        );
        toolHolderRef.current?.rotation.set(0, yaw.current, 0);
      }

      if (onPositionChange) {
        onPositionChange(cameraRef.current.position.clone());
      }
    });

    // 🔕 علشان نمنع تحذير unused
    void movementInput;

    return (
      <>
        <PerspectiveCamera
          ref={cameraRef}
          makeDefault
          fov={60}
          near={0.1}
          far={1000}
          position={[0, 5, 10]}
        />
        <group ref={toolHolderRef} name="toolHolder" />
      </>
    );
  }
);

CameraController.displayName = 'CameraController';
export default CameraController;
