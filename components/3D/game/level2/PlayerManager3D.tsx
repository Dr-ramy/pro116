'use client';

import React, { useState, useCallback, useEffect } from 'react';
import * as THREE from 'three';
import { Html, Line } from '@react-three/drei';
import { ProgressStage } from '@/components/3D/game/types';

interface PlayerOneManager3DProps {
  heldTool?: string | null;
  onStageChange: (stage: ProgressStage) => void;
  onMeasure: (value: number) => void;
  onExposeMeasure?: (fn: () => void) => void;
  onExposePenClick?: (fn: () => void) => void;
  onExposeCottonClick?: (fn: () => void) => void;
  onExposeSprayClick?: (fn: () => void) => void;
  onExposeTapClick?: (fn: () => void) => void;
  objectsMap?: Record<string, THREE.Object3D>;
  onPenDone?: () => void;
  onSprayDone?: () => void;
  onCottonDone?: () => void;
}

export default function PlayerOneManager3D({
  onStageChange,
  onMeasure,
  onExposePenClick,
  onExposeCottonClick,
  onExposeSprayClick,
  onExposeTapClick,
  objectsMap = {},
  onPenDone,
  onSprayDone,
  onCottonDone,
}: PlayerOneManager3DProps) {
  const [marks, setMarks] = useState<{ head: THREE.Vector3 | null; foot: THREE.Vector3 | null }>({
    head: null,
    foot: null,
  });

  // الآن نقاط الدائرة (قائمة نقاط)
  const [TapPoints, setTapPoints] = useState<THREE.Vector3[] | null>(null);
  const [TapLabel, setTapLabel] = useState<{ position: THREE.Vector3; value: number } | null>(null);

  const [stepLabel, setStepLabel] = useState<{ position: THREE.Vector3; text: string } | null>(null);

  const showStepLabel = useCallback((position: THREE.Vector3, text: string) => {
    setStepLabel({ position, text });
    setTimeout(() => setStepLabel(null), 3000);
  }, []);

  // 🖊️ القلم
  const handlePenClick = useCallback(() => {
    const penObj = objectsMap['pen'];
    if (!penObj) return;

    const penPos = new THREE.Vector3();
    penObj.getWorldPosition(penPos);

    if (!marks.head) {
      setMarks((prev) => ({ ...prev, head: penPos.clone() }));
      onStageChange('placing_head');
    } else if (!marks.foot) {
      setMarks((prev) => ({ ...prev, foot: penPos.clone() }));
      onStageChange('marks_ready');
      onPenDone?.();

      showStepLabel(
        penPos.clone().add(new THREE.Vector3(0, 8, -5)),
        '✅ Pen step completed! Spray unlocked'
      );
    } else {
      setMarks({ head: null, foot: null });
      setTapLabel(null);
      setTapPoints(null);
      onStageChange('idle');
    }
  }, [marks, objectsMap, onPenDone, onStageChange, showStepLabel]);

  // 🧴 البخاخة
  const handleSprayClick = useCallback(() => {
    const sprayObj = objectsMap['spray'];
    if (!sprayObj) return;

    const startPos = sprayObj.position.clone();
    const amplitude = 5;
    const duration = 1000;

    let elapsed = 0;
    const startTime = performance.now();

    const animate = (time: number) => {
      elapsed = time - startTime;
      const t = (elapsed % duration) / duration;
      const offset = Math.sin(t * Math.PI * 2) * amplitude;
      sprayObj.position.x = startPos.x + offset;

      if (elapsed < duration * 2) {
        requestAnimationFrame(animate);
      } else {
        sprayObj.position.copy(startPos);
        onStageChange('sprayed');
        onSprayDone?.();
        showStepLabel(
          sprayObj.position.clone().add(new THREE.Vector3(0, 8, -5)),
          '✅ Spray step completed! Cotton unlocked'
        );
      }
    };

    requestAnimationFrame(animate);
  }, [objectsMap, onStageChange, onSprayDone, showStepLabel]);

  // 🧵 القطن
  const handleCottonClick = useCallback(() => {
    const cottonObj = objectsMap['cotton'];
    if (!cottonObj) return;

    const startPos = cottonObj.position.clone();
    const amplitude = 5;
    const duration = 1000;

    let elapsed = 0;
    const startTime = performance.now();

    const animate = (time: number) => {
      elapsed = time - startTime;
      const t = (elapsed % duration) / duration;
      const offset = Math.sin(t * Math.PI * 2) * amplitude;
      cottonObj.position.x = startPos.x + offset;

      if (elapsed < duration * 2) {
        requestAnimationFrame(animate);
      } else {
        cottonObj.position.copy(startPos);

        const mesh = cottonObj as THREE.Mesh;
        if (mesh.material) {
          (mesh.material as THREE.MeshStandardMaterial).color.set('black');
        }

        onStageChange('cotton_placed');
        onCottonDone?.();
        showStepLabel(
          cottonObj.position.clone().add(new THREE.Vector3(0, 8, -5)),
          '✅ Cotton step completed! Tap unlocked'
        );
      }
    };

    requestAnimationFrame(animate);
  }, [objectsMap, onStageChange, onCottonDone, showStepLabel]);

  // 📏 Tap → رسم دائرة بدل خط
  const handleTapClick = useCallback(() => {
    if (!marks.head || !marks.foot) return;

    // 👇 افصل القطن لو موجود (كما قبل)
    const cottonObj = objectsMap['cotton'];
    if (cottonObj?.parent) {
      cottonObj.parent.remove(cottonObj); // شيله من مكانه الحالي
      // لو حابب ترجع تحطّه في مكان معين، تعمل ذلك هنا
      onStageChange('cotton_placed');
    }

    const distance = marks.head.distanceTo(marks.foot);
    const midPoint = new THREE.Vector3()
      .addVectors(marks.head, marks.foot)
      .multiplyScalar(0.5);

    // ---- حساب نقاط الدائرة ----
    const radius = distance / 2; // دائرة قطرها المسافة بين النقطتين
    const segments = 64; // عدد نقاط الدائرة (زي smoothness)
    const circlePoints: THREE.Vector3[] = [];

    // نجعل الدائرة في مستوى XZ على ارتفاع منتصف النقطتين (midPoint.y)
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const x = midPoint.x + Math.cos(theta) * radius;
      const y = midPoint.y; // ثابت (دائرة أفقية)
      const z = midPoint.z + Math.sin(theta) * radius;
      circlePoints.push(new THREE.Vector3(x, y, z));
    }

    // خزّن نقاط الدائرة لعرضها في JSX
    setTapPoints(circlePoints);

    const labelPos = midPoint.clone().add(new THREE.Vector3(0, 1, 0));
    setTapLabel({ position: labelPos, value: distance });

    onMeasure(distance);
    onStageChange('measured');

    if (distance >= .5 && distance <= 1.5) {
      showStepLabel(labelPos, '✅ Correct measurement!');
    } else {
      showStepLabel(labelPos, '❌ Incorrect measurement!');
    }
  }, [marks, objectsMap, onMeasure, onStageChange, showStepLabel]);

  // ✅ expose للدوال
  useEffect(() => { onExposePenClick?.(handlePenClick); }, [handlePenClick, onExposePenClick]);
  useEffect(() => { onExposeCottonClick?.(handleCottonClick); }, [handleCottonClick, onExposeCottonClick]);
  useEffect(() => { onExposeSprayClick?.(handleSprayClick); }, [handleSprayClick, onExposeSprayClick]);
  useEffect(() => { onExposeTapClick?.(handleTapClick); }, [handleTapClick, onExposeTapClick]);

  // 🟢 Render markers
  const markers: React.ReactNode[] = [];
  if (marks.head) {
    markers.push(
      <mesh key="head" position={marks.head}>
        <sphereGeometry args={[0.2, 4, 4]} />
        <meshStandardMaterial color="lime" />
      </mesh>
    );
  }
  if (marks.foot) {
    markers.push(
      <mesh key="foot" position={marks.foot}>
        <sphereGeometry args={[0.2, 4, 4]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    );
  }

  return (
    <>
      {markers}

      {/* ✅ دائرة بدلاً من خط */}
      {TapPoints && (
        <Line
          points={TapPoints}
          color={TapLabel?.value && TapLabel.value >= .5 && TapLabel.value <= 1 ? 'lime' : 'red'}
          lineWidth={3}
        />
      )}

      {/* ✅ نص المسافة */}
      {TapLabel && (
        <Html position={TapLabel.position} center>
          <div className="bg-black/70 text-white px-3 py-2 rounded text-base font-bold">
            {TapLabel.value.toFixed(2)} m
          </div>
        </Html>
      )}

      {/* ✅ Label عام لكل خطوة */}
      {stepLabel && (
        <Html position={stepLabel.position} center>
          <div className="bg-black/80 text-white px-3 py-2 rounded text-base font-semibold shadow-lg">
            {stepLabel.text}
          </div>
        </Html>
      )}
    </>
  );
}
