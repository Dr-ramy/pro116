'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';
import gsap from 'gsap';

// Components
import Player from '@/components/3D/player/Player';
import CameraController, { CameraControllerRef } from '@/components/3D/player/CameraController';
import Skybox from '@/components/3D/utils/Skybox';
import CameraJoystick from '@/components/3D/player/CameraJoystick';
import Joystick from '@/components/3D/player/JoystickControls';
import Room from '@/app/3D/scenes/room1/Room';
import AddObjects from '@/components/3D/objects/AddObjects';
import { ProgressStage } from '@/components/3D/game/types';
import PlayerOneManagerUI from '@/components/3D/game/level7/PlayerManagerUI';
import PlayerOneManager3D from '@/components/3D/game/level7/PlayerManager3D';
import UIOverlay from '@/components/3D/game/level7/UIOverlay';

export default function HomePage() {
const [playerPosition, setPlayerPos] = useState(new THREE.Vector3(0, 0, 0));
  const [cameraJoystickInput, setCameraJoystickInput] = useState({ x: 0, y: 0 });
  const [movementInput, setMovementInput] = useState({ x: 0, y: 0 });
  const [cameraMode] = useState<'first-person' | 'third-person'>('first-person');
  const [sensitivity] = useState(0.005);

  const playerRef = useRef<THREE.Object3D | null>(null);
  const cameraControllerRef = useRef<CameraControllerRef | null>(null);

  // ✅ Game state
  const [heldTool, setHeldTool] = useState<string | null>(null);
  const [, setProgressStage] = useState<ProgressStage>('idle');
  const [, setLastMeasurement] = useState<number | null>(null);

  // ✅ hooks exposed from 3D manager
  const glovesClickRef = useRef<() => void>(() => {}); // ✅ بدل pen
const heightClickRef = useRef<() => void>(() => {});
  const childClickRef = useRef<() => void>(() => {});


  // ✅ Game Progress Flags
  const [glovesDone, setGlovesDone] = useState(false); // ✅ بدل penDone
  const [scale2Done, setscale2Done] = useState(false);
  const [childDone, setchildDone] = useState(false);

    console.log(childDone);

  // ✅ objects management
  const [heldObjectId, setHeldObjectId] = useState<string | null>(null);
  const [objectsMap, setObjectsMap] = useState<Record<string, THREE.Object3D>>({});

  const handleObjectsLoaded = useCallback((newObj: Record<string, THREE.Object3D>) => {
    setObjectsMap((prev) => ({ ...prev, ...newObj }));
  }, []);

console.log(playerPosition); // 🔹 استخدام بسيط يخلّي ESLint يسكت

useEffect(() => {
  // نجيب الكائن من الخريطة
  const glovesObj = objectsMap['gloves'];
  const camera = cameraControllerRef.current?.camera;
  // نتأكد أن الكل موجود وما تم ربطه من قبل
  if (glovesObj && camera && !camera.children.includes(glovesObj)) {
    // نضيفه داخل الكاميرا
    camera.add(glovesObj);
    // نخفيه بالبداية
    glovesObj.visible = false;
    // نضبط مكانه بالنسبة للكاميرا (قيم مبدئية)
    glovesObj.position.set(-0.2, -0.8, -2);
    // نوجهه باتجاه مناسب (حسب الموديل)
    glovesObj.rotation.set(0, 0, 0);
    console.log('🧤 Gloves attached to camera!');
  }
}, [objectsMap, cameraControllerRef]);

// 🧤 زر القفازات: تبديل بين الظهور والإخفاء
const handleGlovesClick = useCallback(() => {
  const glovesObj = objectsMap['gloves'];
  if (glovesObj) {
    const newState = !glovesObj.visible; // عكس الحالة الحالية
    glovesObj.visible = newState;
    setGlovesDone(newState); // true إذا لبسها، false إذا خلعها
    console.log(newState ? '🧤 Gloves worn!' : '🚫 Gloves removed!');
  } else {
    console.warn('⚠️ Gloves object not found in objectsMap');
  }
}, [objectsMap]);


// ⚙️ دالة مساعدة لعرض لابل مؤقت
const showStepLabel = useCallback((position: THREE.Vector3, text: string) => {
  // 👇 ممكن بعدين تضيف HTML أو Text 3D لعرض التسمية
  console.log(`📍 Label at ${position.toArray()}: ${text}`);
}, []);

const handlescale2Click = useCallback(() => {
  const scale2Obj = objectsMap['scale2'];
  if (!scale2Obj) return;
  // 🧭 الموضع الأصلي نجيبه من المشهد نفسه أول مرة
  const originalPos = scale2Obj.userData.originalPos ?? scale2Obj.position.clone();
  // 💾 لو دي أول مرة نضغط، نخزّنه في userData
  if (!scale2Obj.userData.originalPos) {
    scale2Obj.userData.originalPos = originalPos.clone();
  }
  // 🧭 الموضع الجديد (اللي عايز تنقله ليه)
  const newPos = new THREE.Vector3(9, -4.8, 0); // غيّرها زي ما تحب
  // 🔍 نتحقق هو فين دلوقتي
  const currentPos = scale2Obj.position;
  const targetPos =
  currentPos.distanceTo(originalPos) < 0.1 ? newPos : originalPos; // 👈 لو قريب من الأصلي يروح للجديد والعكس
  // 🎬 حركة انتقالية بسيطة (Tween)
  const duration = 1000; // ملي ثانية
  const startTime = performance.now();
  const startPos = currentPos.clone();

  const animate = (time: number) => {
    const t = Math.min((time - startTime) / duration, 1); // من 0 إلى 1
    scale2Obj.position.lerpVectors(startPos, targetPos, t);

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      // ✅ بعد الانتقال، نعرض لابل للتأكيد
      showStepLabel(
        targetPos.clone().add(new THREE.Vector3(0, 2, 0)),
        targetPos.equals(newPos)
          ? '📦 Scale2 moved to new position!'
          : '↩️ Scale2 returned to start!'
      );

      // ✅ نحدّث حالة الإنجاز
      setscale2Done(true);
    }
  };

  requestAnimationFrame(animate);
}, [objectsMap, setscale2Done, showStepLabel]);

///////////////////////////////////////////////////////////////////////////////////////**/
// 🧭 لعرض تسميات (Labels)
const showStepLabel1 = useCallback((position: THREE.Vector3, text: string) => {
  console.log(`📍 Label at ${position.toArray()}: ${text}`);
}, []);

// 👶 دالة تحريك الطفل
const handleschildClick = useCallback(() => {
  const childObj = objectsMap['child'];
  if (!childObj) return;

  // 🧠 نتحقق من حالة الأنيميشن أولًا
  const currentAnimation =
    childObj.userData?.currentAnimation?.toLowerCase?.() || 'off';

  console.log('🎬 Current child animation:', currentAnimation);

  // 🚫 لو الحالة "wear" → امنع الحركة واظهر رسالة
  if (currentAnimation === 'wear') {
    console.warn('🚫 لا يمكن تحريك الطفل أثناء حالة "wear"');
    showStepLabel1(
      childObj.position.clone().add(new THREE.Vector3(0, 2, 0)),
      '⚠️ لا يمكن تحريك الطفل أثناء حالة اللبس!'
    );
    return;
  }

  // 🧭 الموضع الأصلي نجيبه من المشهد نفسه أول مرة
  const originalPos =
    childObj.userData.originalPos ?? childObj.position.clone();

  // 💾 نخزّنه في userData لو مش موجود
  if (!childObj.userData.originalPos) {
    childObj.userData.originalPos = originalPos.clone();
  }

  // 🧭 الموضع الجديد (مكان الميزان)
  const newPos = new THREE.Vector3(21, 1.2, 5.2);

  // 🔍 نتحقق هو فين دلوقتي
  const currentPos = childObj.position.clone();
  const targetPos =
    currentPos.distanceTo(originalPos) < 0.1 ? newPos : originalPos;

  // 🎬 حركة انتقالية بسيطة (Tween)
  const duration = 1000; // ملي ثانية
  const startTime = performance.now();
  const startPos = currentPos.clone();

  const animate = (time: number) => {
    const t = Math.min((time - startTime) / duration, 1);
    childObj.position.lerpVectors(startPos, targetPos, t);

    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      // ✅ بعد الانتقال، نعرض لابل للتأكيد
      showStepLabel1(
        targetPos.clone().add(new THREE.Vector3(0, 2, 0)),
        targetPos.equals(newPos)
          ? '📦 الطفل تم نقله إلى الميزان!'
          : '↩️ الطفل عاد إلى مكانه الأصلي!'
      );

      // ✅ نحدّث حالة الإنجاز (لو موجودة)
      if (typeof setchildDone === 'function') {
        setchildDone(true);
      }
    }
  };

  requestAnimationFrame(animate);
}, [objectsMap, setchildDone, showStepLabel1]);

///////////////////////////////////////////////////////////////////////////////////////**/

  const handlePositionChange = useCallback((pos: THREE.Vector3) => {
    setPlayerPos(pos.clone());
  }, []);

  const actionMap = {
    gloves: glovesClickRef, // ✅ بدل pen
    height: heightClickRef,
    child: childClickRef,
  };

return (
    <main style={{ width: '100vw', height: '100vh' }}>
      {/* 🎮 Joysticks */}
      <Joystick
        onMove={(data) => setMovementInput(data)}
        onStop={() => setMovementInput({ x: 0, y: 0 })}
        style={{ position: 'absolute', bottom: 20, left: 20, zIndex: 10 }}
      />

      <CameraJoystick
        onRotate={(data) => setCameraJoystickInput(data)}
        style={{ position: 'absolute', bottom: 20, right: 20, zIndex: 10 }}
      />

      {/* ✅ UI overlay for objects */}
      <UIOverlay
        heldObjectId={heldObjectId}
        setHeldObjectId={setHeldObjectId}
        cameraControllerRef={cameraControllerRef}
        objectsMap={objectsMap}
        glovesDone={glovesDone}   // ✅ بدل penDone
        scale2Done={scale2Done}
        onGlovesClick={handleGlovesClick}    // ✅ دالة تفعيل القفازات
        onScale2Click={handlescale2Click} // 👈 ضيف دي
        handleschildClick={handleschildClick} // ✅ الاسم الصح
      />

      {/* ✅ UI Manager for game logic */}
      <PlayerOneManagerUI
        resetGame={() => {
          setProgressStage('idle');
          setHeldTool(null);
          setLastMeasurement(null);
        }}
      />

      {/* 🖼️ Canvas */}
      <Canvas shadows gl={{ antialias: true }}>
        <Skybox />
        <ambientLight intensity={0.3} />
        <directionalLight
          castShadow
          position={[10, 15, 10]}
          intensity={1}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <Environment preset="sunset" background={false} />

        {/* Camera Controller */}
        <CameraController
          ref={cameraControllerRef}
          mode={cameraMode}
          playerRef={playerRef}
          movementInput={movementInput}
          cameraRotation={cameraJoystickInput}
          sensitivity={sensitivity}
          cameraHeight={5}
          rotationSpeed={.5}
          thirdPersonDistance={8}
          thirdPersonHeight={4}
          onPositionChange={handlePositionChange}
        />

        {/* Physics world */}
        <Physics gravity={[0, -9.81, 0]} debug={false}>
          <Room modelPath="/models/buildings/clinic.glb" position={[0, 0, 0]} />

          <Player
            position={[2, 5, 0]}
            scale={[1, 1, 1]}
            speed={3}
            movementInput={movementInput}
            camera={cameraControllerRef.current?.camera}
            onPositionChange={handlePositionChange}
            ref={playerRef}
          />

          {/* 🧩 Objects */}
          <AddObjects
            idsToLoad={['child', 'scale2', 'spray', 'gloves','woman','height']} // ✅ pen → gloves
            playerRef={playerRef}
            heldObjectId={heldObjectId}
            cameraControllerRef={cameraControllerRef}
            onObjectsLoaded={handleObjectsLoaded}
            visibleMap={{}}
            getOnClickAction={(id, defaultAction) => {
              if (id === 'child' || id === 'woman' ) {
                return () => {
                  const obj = objectsMap[id];
                  if (obj) {
                    // دوران سلس حوالين Y
                    gsap.to(obj.rotation, {
                      y: obj.rotation.y + Math.PI / 4,
                      duration: 0.5,
                      ease: 'power2.inOut',
                    });
                  }
                };
              }
              const ref = actionMap[id as keyof typeof actionMap];
              if (ref && ref.current) return () => ref.current!();
              return defaultAction;
            }}
          />

          {/* ✅ Manager 3D */}
          <PlayerOneManager3D
            heldTool={heldTool}
            onStageChange={setProgressStage}
            onMeasure={setLastMeasurement}
            objectsMap={objectsMap}
            onGlovesDone={() => setGlovesDone(true)} // ✅
            onHeightDone={() => setscale2Done(true)} // 👈 بدل onscale2Done
            cameraControllerRef={cameraControllerRef}
            setHeldObjectId={setHeldObjectId}
            onExposeHeightClick={(fn) => { heightClickRef.current = fn; }}
          />
        </Physics>
      </Canvas>
    </main>
  );
}
