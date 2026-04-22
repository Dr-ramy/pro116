'use client';

import React, { useRef, useCallback } from 'react';
import * as THREE from 'three';
import { RapierRigidBody } from '@react-three/rapier';

import ObjectsModel from './ObjectsModel';
import { Objects } from './ObjectsData';
import { CameraControllerRef } from '@/components/3D/player/CameraController';

interface AddObjectsProps {
  playerRef: React.RefObject<THREE.Object3D | null>;
  visibleMap?: Record<string, boolean>;
  heldObjectId?: string | null;
  cameraControllerRef?: React.RefObject<CameraControllerRef | null>; // ✅ أضف | null هنا
  idsToLoad?: string[];
  onObjectsLoaded?: (objects: Record<string, THREE.Object3D>) => void;
  getOnClickAction?: (id: string, defaultAction?: () => void) => (() => void) | undefined; // ✅ جديد
}

const AddObjects: React.FC<AddObjectsProps> = ({
  playerRef,
  visibleMap = {},
  heldObjectId = null,
  cameraControllerRef,
  idsToLoad,
  onObjectsLoaded,
  getOnClickAction, // ✅ جديد
}) => {
  const ObjectsRefs = useRef<Record<string, RapierRigidBody | null>>({});

  const filteredObjects = idsToLoad
    ? Objects.filter((obj) => idsToLoad.includes(obj.id))
    : Objects;

  const handleReady = useCallback(
    (id: string, object: THREE.Object3D) => {
      if (onObjectsLoaded) {
        onObjectsLoaded({ [id]: object });
      }
    },
    [onObjectsLoaded]
  );

  return (
    <>
      {filteredObjects.map((obj) => {
        const isVisible = visibleMap[obj.id] ?? obj.visible ?? true;
        const isHeld = heldObjectId === obj.id;

        return (
          <ObjectsModel
            key={obj.id}
            ref={(el: RapierRigidBody | null) => {
              ObjectsRefs.current[obj.id] = el;
            }}
            onClickAction={
              getOnClickAction
                ? getOnClickAction(obj.id, obj.onClickAction)
                : obj.onClickAction
            }
            url={obj.url}
            name={obj.id}
            rotation={obj.rotation}
            position={obj.position}
            scale={obj.scale}
            playerRef={playerRef}
            tdistance={obj.tdistance}
            animations={obj.animations}
            defaultAnimation={obj.defaultAnimation}
            visible={isVisible}
            isHeld={isHeld}
            cameraControllerRef={cameraControllerRef}
            holdOffset={obj.holdOffset as [number, number, number]}
            onReady={handleReady}
          />
        );
      })}
    </>
  );
};

export default AddObjects;
