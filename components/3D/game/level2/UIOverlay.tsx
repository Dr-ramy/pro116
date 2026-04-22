'use client';

import React from 'react';
import Image from 'next/image';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { Objects } from '@/components/3D/objects/ObjectsData';
import { CameraControllerRef } from '@/components/3D/player/CameraController';

export interface OverlayItem {
  id: string;
  label?: string;
  imgSrc?: string;
}

interface UIOverlayProps {
  heldObjectId: string | null;
  setHeldObjectId: (id: string | null) => void;
  cameraControllerRef: React.RefObject<CameraControllerRef | null>;
  objectsMap: Record<string, THREE.Object3D>;
  className?: string;
  glovesDone?: boolean;   // ✅ NEW
  penDone?: boolean;
  sprayDone?: boolean;
  cottonDone?: boolean;
  onTapClick?: () => void;
  onGlovesClick?: () => void; // ✅ OPTIONAL: handler if you want a special action
}


const overlayItems: OverlayItem[] = [
  { id: 'gloves', label: 'gloves' },
  { id: 'pen', label: 'Pen' },
  { id: 'spray', label: 'Spray' },
  { id: 'cotton', label: 'Cotton' },
  { id: 'tap', label: 'Tap' },
];

export default function UIOverlay({
  heldObjectId,
  setHeldObjectId,
  cameraControllerRef,
  objectsMap,
  className = '',
  glovesDone = false, // ✅
  penDone = false,
  sprayDone = false,
  cottonDone = false,
  onTapClick,
  onGlovesClick, // ✅
}: UIOverlayProps) {
  return (
    <div
      className={
        'fixed top-4 right-4 z-[9999] pointer-events-auto flex flex-col gap-2 p-1 ' +
        className
      }
    >
      {overlayItems.map((it) => {
        const isHeld = heldObjectId === it.id;
        const object = objectsMap[it.id];
        const src = it.imgSrc ?? `/images/${it.id}.png`;

      const isDisabled =
        (it.id === 'pen' && !glovesDone) ||       // ✅ pen locked until gloves done
        (it.id === 'spray' && !penDone) ||
        (it.id === 'cotton' && !sprayDone) ||
        (it.id === 'tap' && (!glovesDone || !penDone || !sprayDone || !cottonDone));

        return (
          <Button
            key={it.id}
            disabled={isDisabled}
            onClick={() => {
              if (it.id === 'tap') {
                if (onTapClick) onTapClick(); // 👈 شغل الدالة
                return;
              }
                if (it.id === 'gloves') {
    if (onGlovesClick) onGlovesClick(); // 🧤 شغّل الدالة
    return; // لا تدخل في نظام الإمساك
  }


              const controller = cameraControllerRef.current;
              if (!controller || isDisabled) return;

              if (heldObjectId && heldObjectId !== it.id) {
                controller.releaseObject(heldObjectId);
              }

              if (isHeld) {
                controller.releaseObject(it.id);
                setHeldObjectId(null);
              } else {
                if (object) {
                  const objData = Objects.find((o) => o.id === it.id);
                  const offset = objData?.holdOffset
                    ? new THREE.Vector3(...objData.holdOffset)
                    : new THREE.Vector3(0.4, -0.35, -0.7);

                  controller.holdObject(it.id, object, offset);
                  setHeldObjectId(it.id);
                } else {
                  console.warn(`Object ${it.id} not found in objectsMap`);
                }
              }
            }}
            variant="ghost"
            aria-label={it.label ?? it.id}
            className={`p-0 w-14 h-14 rounded-md overflow-hidden flex items-center justify-center relative border transition-all duration-150 ${
              isDisabled
                ? 'opacity-50 cursor-not-allowed'
                : isHeld && it.id !== 'tap'
                ? 'border-green-400 shadow-lg bg-green-50 scale-110'
                : 'border-gray-300 hover:shadow-sm bg-gray-50'
            }`}
          >
            <Image
              src={src}
              alt={it.label ?? it.id}
              width={60}
              height={60}
              className="object-contain"
            />

            {isHeld && it.id !== 'tap' && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
            )}

            {!isHeld && !isDisabled && (
              <div className="absolute inset-0 bg-gray-500/50 rounded-md flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <span className="text-white text-xs">👁️‍🗨️</span>
              </div>
            )}
          </Button>
        );
      })}
    </div>
  );
}
