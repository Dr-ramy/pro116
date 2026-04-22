'use client';

import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  useEffect,
  useState,
  useMemo,
} from 'react';
import { useGLTF, Html } from '@react-three/drei';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import {
  RigidBody,
  RapierRigidBody,
  CuboidCollider,
} from '@react-three/rapier';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { FiX, FiMenu } from 'react-icons/fi';
import { CameraControllerRef } from '@/components/3D/player/CameraController';

export interface ObjectsModelProps {
  url: string;
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  playerRef: React.RefObject<THREE.Object3D | null>;
  tdistance?: number;
  animations?: string[];
  defaultAnimation?: string;
  visible?: boolean;
  onClickAction?: () => void;
  holdOffset?: [number, number, number];
  isHeld?: boolean;
  cameraControllerRef?: React.RefObject<CameraControllerRef | null>;
  onReady?: (id: string, object: THREE.Object3D) => void;
  animationtype?: number; // 0 = واحد فقط, 1 = متعدد
}

const ObjectsModel = forwardRef<RapierRigidBody, ObjectsModelProps>(
  (
    {
      url,
      name,
      position,
      rotation = [0, 0, 0],
      scale = 1,
      playerRef,
      tdistance = 3,
      animations: externalAnimations,
      defaultAnimation,
      visible = true,
      onClickAction,
      isHeld = false,
      onReady,
      animationtype = 1,
    },
    ref
  ) => {
    const gltf = useGLTF(url);
    const modelAnimations = useMemo(() => gltf?.animations ?? [], [gltf]);
    const clipNames =
      externalAnimations ?? modelAnimations.map((c) => c.name.toLowerCase());

    const rigidRef = useRef<RapierRigidBody>(null);
    useImperativeHandle(ref, () => rigidRef.current!, []);

    const wasNear = useRef(false);
    const [showMenu, setShowMenu] = useState(false);
    const [colliderSize, setColliderSize] = useState<[number, number, number]>([
      1, 1, 1,
    ]);
    const mixerRef = useRef<THREE.AnimationMixer | null>(null);
    const actions = useRef<Record<string, THREE.AnimationAction>>({});
    console.log(isHeld);
    // حفظ المرجع الأصلي
    useEffect(() => {
      if (gltf?.scene) {
        gltf.scene.name = name;
        if (onReady) onReady(name, gltf.scene);
      }
    }, [gltf, name, onReady]);

    useEffect(() => {
      if (gltf?.scene) {
        gltf.scene.userData.animationtype = animationtype ?? 1;
      }
    }, [gltf, animationtype]);

    useEffect(() => {
      if (rigidRef.current) {
        rigidRef.current.setTranslation(
          {
            x: position[0],
            y: position[1],
            z: position[2],
          },
          true
        );
      }
    }, [position, name]);

    const [activeActions, setActiveActions] = useState<string[]>(() => {
      if (defaultAnimation) return [defaultAnimation.toLowerCase()];
      if (clipNames.includes('idle')) return ['idle'];
      return [];
    });

    // تحميل الأنيميشن
    useEffect(() => {
      if (!gltf || modelAnimations.length === 0) return;

      const mixer = new THREE.AnimationMixer(gltf.scene);
      mixerRef.current = mixer;

      modelAnimations.forEach((clip) => {
        actions.current[clip.name.toLowerCase()] = mixer.clipAction(clip);
      });

      if (defaultAnimation && actions.current[defaultAnimation.toLowerCase()]) {
        const action = actions.current[defaultAnimation.toLowerCase()];
        action.reset().setEffectiveWeight(1).fadeIn(0.2).play();
        gltf.scene.userData.currentAnimation = defaultAnimation.toLowerCase();
      } else {
        gltf.scene.userData.currentAnimation = 'off';
      }

      return () => {
        mixer.stopAllAction();
        mixer.uncacheRoot(gltf.scene);
      };
    }, [gltf, modelAnimations, defaultAnimation]);

              // ✅ toggleAction يدعم نوع الأنيميشن
          const toggleAction = (clip: string) => {
            setActiveActions((prev) => {
              const clipLower = clip.toLowerCase();
              const type = Number(
                gltf?.scene?.userData?.animationtype ?? animationtype ?? 1
              );

              let newActions: string[] = [];

              if (type === 0) {
                // 🟢 نظام واحد فقط
                if (clipLower === 'idle') {
                  newActions = ['idle']; // idle فقط
                } else {
                  // دايمًا واحد بس
                  newActions = [clipLower];
                }
              } else {
                // 🟢 نظام متعدد
                if (clipLower === 'idle') {
                  // idle يوقف الكل
                  newActions = ['idle'];
                } else {
                  if (prev.includes(clipLower)) {
                    // ❌ لو شغّال → وقفه
                    newActions = prev.filter((a) => a !== clipLower);
                    // لو فاضي → رجع idle
                    if (newActions.length === 0) newActions = ['idle'];
                  } else {
                    // ✅ شغّله + أشيل idle لو موجود
                    newActions = [...prev.filter((a) => a !== 'idle'), clipLower];
                  }
                }
              }

              // ✅ خزّن في userData
              if (gltf?.scene) {
                gltf.scene.userData.currentAnimation = newActions[0];
                gltf.scene.userData.activeAnimations = newActions;
                console.log(
                  `🎬 Animation switched → [${newActions.join(', ')}] | Type: ${type}`
                );
              }

              return newActions;
            });
          };




    // تشغيل/إيقاف الأنيميشن
        useEffect(() => {
          if (!mixerRef.current) return;

          // ❌ أوقف كل الأنيميشنز قبل أي حاجة
          Object.values(actions.current).forEach((action) => {
            action.stop();
            action.reset();
          });

          // ✅ idle = حالة افتراضية (لو موجودة)
          if (activeActions.length === 1 && activeActions[0] === 'idle') {
            if (actions.current['idle']) {
              actions.current['idle']
                .reset()
                .setEffectiveWeight(1)
                .fadeIn(0.2)
                .play();
            }
          } else {
            // ✅ شغّل فقط اللي في activeActions
            activeActions.forEach((name) => {
              if (actions.current[name]) {
                actions.current[name]
                  .reset()
                  .setEffectiveWeight(1)
                  .fadeIn(0.2)
                  .play();
              }
            });
          }

          // 🟢 حساب الكوليدر (زي عندك)
          const id = requestAnimationFrame(() => {
            if (!gltf?.scene) return;

            const box = new THREE.Box3().setFromObject(gltf.scene);
            const size = new THREE.Vector3();
            box.getSize(size);

            setColliderSize([size.x / 2, size.y / 2, size.z / 2]);
          });

          return () => cancelAnimationFrame(id);
        }, [activeActions, gltf]);

    useEffect(() => {
      if (!gltf?.scene) return;
      gltf.scene.rotation.set(...rotation);
    }, [gltf, rotation]);

    // حساب المسافة من اللاعب
    useFrame((_, delta) => {
      if (!visible) return;
      if (!playerRef.current || !rigidRef.current) return;

      const playerPos = new THREE.Vector3();
      playerRef.current.getWorldPosition(playerPos);

      const t = rigidRef.current.translation();
      const npcPos = new THREE.Vector3(t.x, t.y, t.z);

      const distance = playerPos.distanceTo(npcPos);
      const isNear = distance < tdistance;

      if (isNear && !wasNear.current) {
        wasNear.current = true;
        setShowMenu(true);
      }

      if (!isNear && wasNear.current) {
        wasNear.current = false;
        setShowMenu(false);
      }

      mixerRef.current?.update(delta);
    });

    if (!visible) {
      return null;
    }

    return (
      <RigidBody
        ref={rigidRef}
        type="kinematicVelocity"
        colliders={false}
        position={position}
        name={name}
      >
        {visible && (
          <CuboidCollider
            args={colliderSize}
            position={[0, colliderSize[1], 0]}
          />
        )}

        <primitive
          object={gltf.scene}
          scale={scale}
          rotation={rotation}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            e.stopPropagation();
            if (onClickAction) onClickAction();
          }}
        />

        {showMenu && (
          <Html position={[0, colliderSize[1] * 2 + 0.5, 0]}>
            <div className="flex flex-row items-center space-x-2 bg-white/90 p-2 rounded-lg shadow-md">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="default" size="icon">
                    <FiMenu className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-40">
                  {clipNames.length > 0 ? (
                    clipNames.map((clip) => (
                      <DropdownMenuItem
                        key={clip}
                        onClick={() => toggleAction(clip)}
                      >
                        {activeActions.includes(clip)
                          ? `✓ ${clip}`
                          : clip}
                      </DropdownMenuItem>
                    ))
                  ) : (
                    <DropdownMenuItem onClick={() => toggleAction('idle')}>
                      idle
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="destructive"
                size="icon"
                onClick={() => setShowMenu(false)}
              >
                <FiX className="h-4 w-4" />
              </Button>
            </div>
          </Html>
        )}
      </RigidBody>
    );
  }
);

ObjectsModel.displayName = 'ObjectsModel';
export default ObjectsModel;
