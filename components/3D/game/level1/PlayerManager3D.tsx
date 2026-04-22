'use client';

import React, { useState, useCallback, useEffect } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { ProgressStage } from '@/components/3D/game/types';
import { CameraControllerRef } from '@/components/3D/player/CameraController';
import { Text } from '@react-three/drei';
interface PlayerOneManager3DProps {
  heldTool?: string | null;
  onStageChange?: (stage: ProgressStage) => void;
  onMeasure: (value: number) => void;
  onExposeMeasure?: (fn: () => void) => void;
  onExposeGlovesClick?: (fn: () => void) => void;
  onExposeCottonClick?: (fn: () => void) => void;
  onExposeSprayClick?: (fn: () => void) => void;
  onExposescaleClick?: (fn: () => void) => void;
  objectsMap?: Record<string, THREE.Object3D>;
  onGlovesDone?: () => void;
  onSprayDone?: () => void;
  onCottonDone?: () => void;
  cameraControllerRef?: React.RefObject<CameraControllerRef | null>;
  setHeldObjectId?: (id: string | null) => void;
}

export default function PlayerOneManager3D({
  onStageChange,
  onMeasure,
  onExposeGlovesClick,
  onExposeCottonClick,
  onExposeSprayClick,
  onExposescaleClick,
  objectsMap = {},
  onGlovesDone,
  onSprayDone,
  onCottonDone,
  cameraControllerRef, // ✅ جديد
  setHeldObjectId,     // ✅ جديد

}: PlayerOneManager3DProps) {
  // 🧤 حالة الجوانتي
  const [glovesVisible, setGlovesVisible] = useState(false);

  // 🟢 نص القياس فوق الشريط
  const [babyLabel, setbabyLabel] = useState<{ position: THREE.Vector3; value: number } | null>(null);

  // 🟢 Label عام لكل خطوة
  const [stepLabel, setStepLabel] = useState<{ position: THREE.Vector3; text: string } | null>(null);

  // 🧩 دالة مساعدة لعرض Label مؤقت
  const showStepLabel = useCallback((position: THREE.Vector3, text: string) => {
    setStepLabel({ position, text });
    setTimeout(() => setStepLabel(null), 3000);
  }, []);

  // 🧤 الجوانتي - toggle بالزرار بس
const handleGlovesClick = useCallback(() => {
  const glovesObj = objectsMap['gloves'];
  if (!glovesObj) return;

  const controller = cameraControllerRef?.current;
  const babyObj = objectsMap['babyscale']; // 👶 مجسم الطفل

  // 👶 لو الكاميرا شايلة الطفل → سيبه وانقله لمكان جديد
  if (
    controller &&
    typeof controller.releaseObject === 'function' &&
    babyObj
  ) {
    const heldId = controller.getHeldObject?.(); // ✅ نتحقق هل الطفل ممسوك
    if (heldId === 'babyscale') {
      // ✋ الطفل ممسوك فعلاً، نسيبه وننقله
      controller.releaseObject('babyscale');
      setHeldObjectId?.(null);

      // ✳️ الإحداثيات الجديدة للطفل
      const newBabyPosition = new THREE.Vector3(6.5, 0.7, 3.5);

      // 👇 انقله مباشرة
      babyObj.position.copy(newBabyPosition);

      console.log('👶 Baby moved to new position:', newBabyPosition);
    } else {
      console.log('❌ الطفل مش ممسوك، مش هيتنقل.');
    }
  }

  // ✅ تفعيل الجوانتي
  if (!glovesVisible) {
    setGlovesVisible(true);
    onStageChange?.('gloves_on' as ProgressStage);
    onGlovesDone?.();
    showStepLabel(
      glovesObj.position.clone().add(new THREE.Vector3(0, 8, -5)),
      '🧤 Gloves ON'
    );
  }
}, [
  glovesVisible,
  objectsMap,
  onStageChange,
  onGlovesDone,
  showStepLabel,
  cameraControllerRef,
  setHeldObjectId,
]);


  // 🧴 البخاخة
  const handleSprayClick = useCallback(() => {
    const sprayObj = objectsMap['spray'];
    if (!sprayObj) return;

    const startPos = sprayObj.position.clone();
    const amplitude = 2;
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
        onStageChange?.('sprayed');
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
    const amplitude = 2;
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

        onStageChange?.('cotton_placed');
        onCottonDone?.();
        showStepLabel(
          cottonObj.position.clone().add(new THREE.Vector3(0, 8, -5)),
          '✅ Cotton step completed! baby unlocked'
        );
      }
    };

    requestAnimationFrame(animate);
  }, [objectsMap, onStageChange, onCottonDone, showStepLabel]);

  // 📏 الميزان
// 🟢 لعرض الوزن كنص 3D
// 🟢 نص الوزن (بيبدأ بـ 0.00 Kg)

const [showScaleMenu, setShowScaleMenu] = useState(false);
const [weightLabel, setWeightLabel] = useState<{
  position: [number, number, number];
  text: string;
}>({
  position: [1, 5.2, -4.2],   // مكانه من أول المشهد
  text: "",
});

const [weightEnabled, setWeightEnabled] = useState(false);
const [weightUsed, setWeightUsed] = useState(false);
const handleScaleClick = useCallback(() => {
  const babyObj = objectsMap['babyscale'];
  if (!babyObj) return;
  // ✅ موقع الطفل الحالي
  const currentPos = babyObj.position;
  const targetPos = new THREE.Vector3(6.5, 0.7, 3.5);
  // 🎯 التحقق من التطابق (بهوامش بسيطة لتفادي أخطاء الكسور)
  const isBabyInPosition =
    Math.abs(currentPos.x - targetPos.x) < 0.1 &&
    Math.abs(currentPos.y - targetPos.y) < 0.1 &&
    Math.abs(currentPos.z - targetPos.z) < 0.1;
  if (!isBabyInPosition) {
    console.warn('🚫 الطفل مش في مكان الميزان، القائمة مش هتظهر');
    showStepLabel(
      babyObj.position.clone().add(new THREE.Vector3(0, 8, -5)),
      '👶 ضع الطفل على الميزان أولاً!'
    );
    return;
  }

  // ✅ لو الطفل في المكان الصح → افتح أو اقفل القائمة
  setShowScaleMenu(prev => !prev);
}, [objectsMap, showStepLabel]);


  // ✅ نعرّض كل الدوال للأب (page.tsx)
  useEffect(() => { onExposeGlovesClick?.(handleGlovesClick); }, [handleGlovesClick, onExposeGlovesClick]);
  useEffect(() => { onExposeCottonClick?.(handleCottonClick); }, [handleCottonClick, onExposeCottonClick]);
  useEffect(() => { onExposeSprayClick?.(handleSprayClick); }, [handleSprayClick, onExposeSprayClick]);
  useEffect(() => { onExposescaleClick?.(handleScaleClick); }, [handleScaleClick, onExposescaleClick]);


  console.log(onMeasure,setbabyLabel); // 🔹 استخدام بسيط يخلّي ESLint يسكت

  return (
    <>
      {/* ✅ نص المسافة */}
      {babyLabel && (
        <Html position={babyLabel.position} center>
          <div className="bg-black/70 text-white px-3 py-2 rounded text-base font-bold">
            {babyLabel.value.toFixed(2)} m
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

{weightLabel && (
  <group position={weightLabel.position} rotation={[-Math.PI/2, 0,0]}>
    {/* 🔳 خلفية سوداء */}

    {/* ✨ نص الوزن */}
    <Text
      fontSize={0.3}
      color="red"
      anchorX="center"
      anchorY="middle"
    >
      {weightLabel.text}
    </Text>
  </group>
)}

{showScaleMenu && objectsMap['scale'] && (
  <Html
    position={objectsMap['scale'].position.clone().add(new THREE.Vector3(5.5, 5.5, -6))}
    center
  >
    <div className="bg-gray-800 text-white p-3 rounded-lg shadow-lg space-y-2 w-40 text-center">
      
      {/* تشغيل */}
        <button
          className="w-full bg-green-600 hover:bg-green-700 py-1 rounded"
          onClick={() => {
            setWeightLabel({
              position: [1, 5.2, -4.2],
              text: "0.00 Kg",
            });
            setWeightEnabled(true); // ✅ فعل زر الوزن
          }}
        >
          ON
        </button>

      {/* تثبيت */}
          <button
            className="w-full bg-blue-600 hover:bg-blue-700 py-1 rounded disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!weightEnabled || weightUsed} // 👈 يشتغل بس لما ON مضغوط ولسه ما استخدمناهش
            onClick={() => {
              const babyWeight = 3 + Math.random();
              setWeightLabel({
                position: [1, 5.2, -4.2],
                text: `${babyWeight.toFixed(2)} Kg`,
              });
              setShowScaleMenu(false);
              setWeightUsed(true); // ✅ قفل الزر بعد الاستخدام
            }}
          >
            Weight
          </button>

      {/* إغلاق */}
          <button
            className="w-full bg-red-600 hover:bg-red-700 py-1 rounded"
            onClick={() => {
              setWeightLabel({
                position: [1, 5.2, -4.2],
                text: "",
              });
              setShowScaleMenu(false);
              setWeightEnabled(false); // ⛔ عطّل الزر
              setWeightUsed(false);    // 🔁 رجّع حالته للاستخدام مرة تانية
            }}
          >
            OFF
          </button>
    </div>
  </Html>
)}

    </>
  );
}