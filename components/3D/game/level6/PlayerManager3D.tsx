'use client';

import React, { useState, useCallback, useEffect } from 'react';
import * as THREE from 'three';
import { Html, Text } from '@react-three/drei';
import { ProgressStage } from '@/components/3D/game/types';
import { CameraControllerRef } from '@/components/3D/player/CameraController';

interface PlayerOneManager3DProps {
  heldTool?: string | null;
  onStageChange?: (stage: ProgressStage) => void;
  onMeasure: (value: number) => void;
  onExposescale2Click?: (fn: () => void) => void;
  objectsMap?: Record<string, THREE.Object3D>;
  onGlovesDone?: () => void;
  onscale2Done?: () => void;
  cameraControllerRef?: React.RefObject<CameraControllerRef | null>;
  setHeldObjectId?: (id: string | null) => void;
}

export default function PlayerOneManager3D({
  onExposescale2Click,
  objectsMap = {},
}: PlayerOneManager3DProps) {
  // 🟢 Label عام لكل خطوة
  const [stepLabel, setStepLabel] = useState<{ position: THREE.Vector3; text: string } | null>(null);

  // 🧩 دالة مساعدة لعرض Label مؤقت
  const showStepLabel = useCallback((position: THREE.Vector3, text: string) => {
    setStepLabel({ position, text });
    setTimeout(() => setStepLabel(null), 3000);
  }, []);

  // ⚖️ إعدادات الميزان
  const [showScale2Menu, setShowScale2Menu] = useState(false);
  const [weightLabel, setWeightLabel] = useState<{ position: [number, number, number]; text: string }>({
    position: [1, 5.2, -4.2],
    text: '',
  });

  const [weightEnabled, setWeightEnabled] = useState(false);
  const [weightUsed, setWeightUsed] = useState(false);

  // ⚙️ دالة الضغط على الميزان
  const handleScale2Click = useCallback(() => {
    const babyObj = objectsMap['child'];
    if (!babyObj) return;

    // 🎯 الإحداثيات المطلوبة للطفل على الميزان
    const targetPos = new THREE.Vector3(1, 0.2, 5);

    // 📍 الموقع الحالي للطفل
    const currentPos = babyObj.position.clone();

    // ✅ نتحقق باستخدام المسافة (أكثر دقة ومرونة)
    const isBabyInPosition = currentPos.distanceTo(targetPos) < 0.3;

    console.log('👶 Current baby position:', currentPos);
    console.log('🎯 Target position:', targetPos);
    console.log('✅ Is in position?', isBabyInPosition);

    if (!isBabyInPosition) {
      console.warn('🚫 الطفل مش في مكان الميزان، القائمة مش هتظهر');
      showStepLabel(
        babyObj.position.clone().add(new THREE.Vector3(0, 2, 0)),
        '👶 ضع الطفل على الميزان أولاً!'
      );
      return;
    }

    // ✅ لو الطفل في المكان الصح → افتح أو اقفل القائمة
    setShowScale2Menu((prev) => !prev);
  }, [objectsMap, showStepLabel]);

  // ✅ نعرض الدالة للأب
  useEffect(() => {
    onExposescale2Click?.(handleScale2Click);
  }, [handleScale2Click, onExposescale2Click]);

  return (
    <>
      {/* 🏷️ لابل عام لكل خطوة */}
      {stepLabel && (
        <Html position={stepLabel.position} center>
          <div className="bg-black/80 text-white px-3 py-2 rounded text-base font-semibold shadow-lg">
            {stepLabel.text}
          </div>
        </Html>
      )}

      {/* 🔢 نص الوزن */}
      {weightLabel && (
        <group position={weightLabel.position} rotation={[-Math.PI / 2, 0, 0]}>
          <Text fontSize={0.3} color="red" anchorX="center" anchorY="middle">
            {weightLabel.text}
          </Text>
        </group>
      )}

      {/* ⚙️ قائمة التحكم في الميزان */}
      {showScale2Menu && objectsMap['scale2'] && (
        <Html position={objectsMap['scale2'].position.clone().add(new THREE.Vector3(5.5, 5.5, -6))} center>
          <div className="bg-gray-800 text-white p-3 rounded-lg shadow-lg space-y-2 w-40 text-center">
            {/* ✅ زر التشغيل */}
            <button
              className="w-full bg-green-600 hover:bg-green-700 py-1 rounded"
              onClick={() => {
                setWeightLabel({
                  position: [10.1, .4, -7.2],
                  text: '0.00',
                });
                setWeightEnabled(true);
                setWeightUsed(false);
              }}
            >
              ON
            </button>

            {/* ⚖️ زر الوزن */}
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 py-1 rounded disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!weightEnabled || weightUsed}
              onClick={() => {
                const babyWeight = 11 + Math.random();
                setWeightLabel({
                  position: [10.1, .4, -7.2],
                  text: `${babyWeight.toFixed(2)} `,
                });
                setWeightUsed(true);
                setShowScale2Menu(false);
              }}
            >
              Weight
            </button>

            {/* 🔴 زر الإيقاف */}
            <button
              className="w-full bg-red-600 hover:bg-red-700 py-1 rounded"
              onClick={() => {
                setWeightLabel({
                  position: [10.1, .4, -7.2],
                  text: '',
                });
                setShowScale2Menu(false);
                setWeightEnabled(false);
                setWeightUsed(false);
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
