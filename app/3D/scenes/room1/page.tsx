'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import * as THREE from 'three';

// Components
import Player from '@/components/3D/player/Player';
import CameraController, { CameraControllerRef } from '@/components/3D/player/CameraController';
import Skybox from '@/components/3D/utils/Skybox';
import CameraJoystick from '@/components/3D/player/CameraJoystick';
import Joystick from '@/components/3D/player/JoystickControls';
import Room from '@/app/3D/scenes/room1/Room';
import AddObjects from '@/components/3D/objects/AddObjects';
import { ProgressStage } from '@/components/3D/game/types';
import PlayerOneManagerUI from '@/components/3D/game/level1/PlayerManagerUI';
import PlayerOneManager3D from '@/components/3D/game/level1/PlayerManager3D';
import UIOverlay from '@/components/3D/game/level1/UIOverlay';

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
  const measureRef = useRef<() => void>(() => {});
  const glovesClickRef = useRef<() => void>(() => {}); // ✅ بدل pen
  const cottonClickRef = useRef<() => void>(() => {});
  const sprayClickRef = useRef<() => void>(() => {});
  const scaleClickRef = useRef<() => void>(() => {});

  // ✅ Game Progress Flags
  const [glovesDone, setGlovesDone] = useState(false); // ✅ بدل penDone
  const [sprayDone, setSprayDone] = useState(false);
  const [cottonDone, setCottonDone] = useState(false);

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


  const handlePositionChange = useCallback((pos: THREE.Vector3) => {
    setPlayerPos(pos.clone());
  }, []);

  const actionMap = {
    gloves: glovesClickRef, // ✅ بدل pen
    cotton: cottonClickRef,
    spray: sprayClickRef,
    scale: scaleClickRef,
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
        sprayDone={sprayDone}
        cottonDone={cottonDone}
        onGlovesClick={handleGlovesClick}    // ✅ دالة تفعيل القفازات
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
            position={[-4, 5, 0]}
            scale={[1, 1, 1]}
            speed={1}
            movementInput={movementInput}
            camera={cameraControllerRef.current?.camera}
            onPositionChange={handlePositionChange}
            ref={playerRef}
          />

          {/* 🧩 Objects */}
          <AddObjects
            idsToLoad={['babyscale', 'cotton', 'spray', 'scale', 'gloves','mother']} // ✅ pen → gloves
            playerRef={playerRef}
            heldObjectId={heldObjectId}
            cameraControllerRef={cameraControllerRef}
            onObjectsLoaded={handleObjectsLoaded}
            visibleMap={{}}
            getOnClickAction={(id, defaultAction) => {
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
            onExposeMeasure={(fn) => { measureRef.current = fn; }}
            onExposeGlovesClick={(fn) => { glovesClickRef.current = fn; }} // ✅
            onExposeCottonClick={(fn) => { cottonClickRef.current = fn; }}
            onExposeSprayClick={(fn) => { sprayClickRef.current = fn; }}
            onExposescaleClick={(fn) => { scaleClickRef.current = fn; }}
            onGlovesDone={() => setGlovesDone(true)} // ✅
            onSprayDone={() => setSprayDone(true)}
            onCottonDone={() => setCottonDone(true)}
            cameraControllerRef={cameraControllerRef}
            setHeldObjectId={setHeldObjectId}
          />
        </Physics>
      </Canvas>
    </main>
  );
}
